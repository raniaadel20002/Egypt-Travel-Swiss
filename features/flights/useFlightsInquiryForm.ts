"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  CreateFlightPassengerPayload,
  FlightBookingTypeEnum,
  FlightTripTypeEnum,
} from "@/models/flightBooking";
import {
  useCitiesQuery,
  useCountriesQuery,
} from "@/features/flightLocations/useFlightLocations";
import { useCreateFlightBookingMutation } from "@/features/flights/useFlightBookings";
import { useBookingReceiptStore } from "@/features/bookings/useBookingReceiptStore";
import { buildFlightReceiptSnapshot } from "@/shared/utils/bookingReceiptBuilders";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { getTomorrowIsoDate } from "@/shared/utils/cartPricing";
import {
  buildFlightSuccessUrl,
  buildPublicFlightPayload,
  makeDefaultPassenger,
  parseFlightSearchParams,
  validateFlightForm,
} from "./flightInquiryHelpers";

export function useFlightsInquiryForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, dictionary } = useLocale();
  const t = dictionary.flightsPage;
  const backendLang = localeToBackendLanguage(locale);

  const [bookingType, setBookingType] = useState(FlightBookingTypeEnum.CountryToEgypt);
  const [tripType, setTripType] = useState(FlightTripTypeEnum.RoundTrip);
  const [fromCountryId, setFromCountryId] = useState<number | null>(null);
  const [fromCustomCountry, setFromCustomCountry] = useState("");
  const [fromCityId, setFromCityId] = useState<number | null>(null);
  const [fromCustomCity, setFromCustomCity] = useState("");
  const [toCountryId, setToCountryId] = useState<number | null>(null);
  const [toCustomCountry, setToCustomCountry] = useState("");
  const [toCityId, setToCityId] = useState<number | null>(null);
  const [toCustomCity, setToCustomCity] = useState("");

  const [departureAirport, setDepartureAirport] = useState("");
  const [arrivalAirport, setArrivalAirport] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [returnDepartureAirport, setReturnDepartureAirport] = useState("");
  const [returnArrivalAirport, setReturnArrivalAirport] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [transferService, setTransferService] = useState(false);
  const [hotelDropoff, setHotelDropoff] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [passengers, setPassengers] = useState<CreateFlightPassengerPayload[]>([
    makeDefaultPassenger(),
  ]);

  useEffect(() => {
    const query = parseFlightSearchParams(searchParams);

    if (query.from) {
      setDepartureAirport(query.from);
      setReturnArrivalAirport(query.from);
      setBookingType(FlightBookingTypeEnum.CountryToEgypt);
    }
    if (query.to) {
      setArrivalAirport(query.to);
      setReturnDepartureAirport(query.to);
    }
    if (query.departureDate) setDepartureDate(query.departureDate);
    if (query.returnDate) {
      setReturnDate(query.returnDate);
      setTripType(FlightTripTypeEnum.RoundTrip);
    }
    if (query.passengerCount) {
      setPassengers(
        Array.from({ length: query.passengerCount }, () => makeDefaultPassenger())
      );
    }
    setTransferService(query.transferService);
    setHotelDropoff(query.hotelDropoff);
  }, [searchParams]);

  const handleBookingTypeChange = (type: FlightBookingTypeEnum) => {
    setBookingType(type);
    if (type !== FlightBookingTypeEnum.CountryToEgypt) {
      setFromCountryId(null);
      setFromCustomCountry("");
      setFromCityId(null);
      setFromCustomCity("");
    }
    if (type !== FlightBookingTypeEnum.EgyptToCountry) {
      setToCountryId(null);
      setToCustomCountry("");
      setToCityId(null);
      setToCustomCity("");
    }
  };

  const handleDepartureAirportChange = (val: string) => {
    setDepartureAirport(val);
    setReturnArrivalAirport(val);
  };

  const handleArrivalAirportChange = (val: string) => {
    setArrivalAirport(val);
    setReturnDepartureAirport(val);
  };

  const handleSwapDirection = () => {
    if (bookingType === FlightBookingTypeEnum.EgyptToCountry) {
      handleBookingTypeChange(FlightBookingTypeEnum.CountryToEgypt);
      setFromCountryId(toCountryId);
      setFromCustomCountry(toCustomCountry);
      setFromCityId(toCityId);
      setFromCustomCity(toCustomCity);
    } else if (bookingType === FlightBookingTypeEnum.CountryToEgypt) {
      handleBookingTypeChange(FlightBookingTypeEnum.EgyptToCountry);
      setToCountryId(fromCountryId);
      setToCustomCountry(fromCustomCountry);
      setToCityId(fromCityId);
      setToCustomCity(fromCustomCity);
    }
    const prevDep = departureAirport;
    setDepartureAirport(arrivalAirport);
    setArrivalAirport(prevDep);
    setReturnDepartureAirport(prevDep);
    setReturnArrivalAirport(arrivalAirport);
  };

  const { data: countriesRes } = useCountriesQuery({ Language: backendLang, PageSize: 200 });
  const { data: fromCitiesRes } = useCitiesQuery(
    { CountryId: fromCountryId ?? undefined, Language: backendLang, PageSize: 200 },
    Boolean(fromCountryId)
  );
  const { data: toCitiesRes } = useCitiesQuery(
    { CountryId: toCountryId ?? undefined, Language: backendLang, PageSize: 200 },
    Boolean(toCountryId)
  );

  const createMutation = useCreateFlightBookingMutation();

  const handleClear = () => {
    handleBookingTypeChange(FlightBookingTypeEnum.CountryToEgypt);
    setDepartureAirport("");
    setArrivalAirport("");
    setReturnDepartureAirport("");
    setReturnArrivalAirport("");
    setDepartureDate("");
    setReturnDate("");
    setEmail("");
    setPhone("");
    setSpecialRequests("");
    setTransferService(false);
    setHotelDropoff("");
    setPassengers([makeDefaultPassenger()]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateFlightForm({
      bookingType,
      tripType,
      fromCountryId,
      fromCustomCountry,
      fromCityId,
      fromCustomCity,
      toCountryId,
      toCustomCountry,
      toCityId,
      toCustomCity,
      departureAirport,
      arrivalAirport,
      departureDate,
      returnDate,
      passengers,
      email,
      phone,
      transferService,
      hotelDropoff,
      agreeTerms,
      t,
    });

    if (validationError) {
      toast.error(validationError);
      return;
    }

    const payload = buildPublicFlightPayload({
      bookingType,
      tripType,
      fromCountryId,
      fromCityId,
      toCountryId,
      toCityId,
      departureAirport,
      arrivalAirport,
      departureDate,
      departureTime,
      returnDepartureAirport,
      returnArrivalAirport,
      returnDate,
      returnTime,
      transferService,
      passengers,
    });

    try {
      const created = await createMutation.mutateAsync(payload);
      useBookingReceiptStore.getState().saveReceipt(
        buildFlightReceiptSnapshot({
          id: String(created?.id || ""), bookingType, tripType, departureAirport, arrivalAirport,
          departureDate, departureTime, returnDepartureAirport, returnArrivalAirport,
          returnDate, returnTime, transferService, hotelDropoff, passengers, email, phone, specialRequests,
        })
      );
      toast.success(t.successToast);
      router.push(
        buildFlightSuccessUrl({
          locale,
          bookingId: created?.id || "",
          fullName: passengers[0]?.fullName || "",
          from: departureAirport,
          to: arrivalAirport,
          date: departureDate,
          passengersCount: passengers.length,
          isRoundTrip: tripType === FlightTripTypeEnum.RoundTrip,
          returnDate,
          email,
          phone,
        })
      );
    } catch {
      toast.error(t.errorToast);
    }
  };

  return {
    bookingType,
    setBookingType: handleBookingTypeChange,
    tripType,
    setTripType,
    fromCountryId,
    setFromCountryId,
    fromCustomCountry,
    setFromCustomCountry,
    fromCityId,
    setFromCityId,
    fromCustomCity,
    setFromCustomCity,
    toCountryId,
    setToCountryId,
    toCustomCountry,
    setToCustomCountry,
    toCityId,
    setToCityId,
    toCustomCity,
    setToCustomCity,
    departureAirport,
    handleDepartureAirportChange,
    arrivalAirport,
    handleArrivalAirportChange,
    departureDate,
    setDepartureDate,
    departureTime,
    setDepartureTime,
    returnDepartureAirport,
    setReturnDepartureAirport,
    returnArrivalAirport,
    setReturnArrivalAirport,
    returnDate,
    setReturnDate,
    returnTime,
    setReturnTime,
    passengers,
    setPassengers,
    email,
    setEmail,
    phone,
    setPhone,
    specialRequests,
    setSpecialRequests,
    transferService,
    setTransferService,
    hotelDropoff,
    setHotelDropoff,
    agreeTerms,
    setAgreeTerms,
    countries: countriesRes?.data || [],
    fromCities: fromCitiesRes?.data || [],
    toCities: toCitiesRes?.data || [],
    isSubmitting: createMutation.isPending,
    handleSwapDirection,
    handleClear,
    handleSubmit,
  };
}
