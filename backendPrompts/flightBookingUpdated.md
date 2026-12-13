FlightBookings


POST
/api/FlightBookings


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "bookingType": 1,
  "tripType": 1,
  "isIncludedTransferService": true,
  "fromCountryId": 0,
  "fromCityId": 0,
  "toCountryId": 0,
  "toCityId": 0,
  "departureAirport": "string",
  "arrivalAirport": "string",
  "departureDate": "2026-12-13T13:36:24.523Z",
  "returnDepartureAirport": "string",
  "returnArrivalAirport": "string",
  "returnDate": "2026-12-13T13:36:24.523Z",
  "numberOfPeople": 0,
  "passengers": [
    {
      "fullName": "string",
      "passportNumber": "string",
      "passengerType": 1,
      "baggages": [
        {
          "baggageType": 1,
          "quantity": 0,
          "weightPerItem": 0
        }
      ]
    }
  ]
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "id": 0,
    "bookingType": 1,
    "tripType": 1,
    "isIncludedTransferService": true,
    "fromCountryId": 0,
    "fromCountryName": "string",
    "fromCityId": 0,
    "fromCityName": "string",
    "toCountryId": 0,
    "toCountryName": "string",
    "toCityId": 0,
    "toCityName": "string",
    "departureAirport": "string",
    "arrivalAirport": "string",
    "departureDate": "2026-12-13T13:36:24.525Z",
    "returnDepartureAirport": "string",
    "returnArrivalAirport": "string",
    "returnDate": "2026-12-13T13:36:24.525Z",
    "numberOfPeople": 0,
    "passengers": [
      {
        "id": 0,
        "flightBookingId": 0,
        "fullName": "string",
        "passportNumber": "string",
        "passengerType": 1,
        "baggages": [
          {
            "id": 0,
            "flightPassengerId": 0,
            "baggageType": 1,
            "quantity": 0,
            "weightPerItem": 0
          }
        ]
      }
    ],
    "createdAt": "2026-12-13T13:36:24.525Z",
    "updatedAt": "2026-12-13T13:36:24.525Z"
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

GET
/api/FlightBookings


Parameters
Try it out
Name	Description
BookingType
integer($int32)
(query)
Available values : 1, 2, 3


--
TripType
integer($int32)
(query)
Available values : 1, 2


--
FromCountryId
integer($int32)
(query)
FromCountryId
FromCityId
integer($int32)
(query)
FromCityId
ToCountryId
integer($int32)
(query)
ToCountryId
ToCityId
integer($int32)
(query)
ToCityId
DepartureDateFrom
string($date-time)
(query)
DepartureDateFrom
DepartureDateTo
string($date-time)
(query)
DepartureDateTo
ReturnDateFrom
string($date-time)
(query)
ReturnDateFrom
ReturnDateTo
string($date-time)
(query)
ReturnDateTo
MinPeople
integer($int32)
(query)
MinPeople
MaxPeople
integer($int32)
(query)
MaxPeople
Language
string
(query)
Language
PageNumber
integer($int32)
(query)
PageNumber
PageSize
integer($int32)
(query)
PageSize
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": [
    {
      "id": 0,
      "bookingType": 1,
      "tripType": 1,
      "isIncludedTransferService": true,
      "fromCountryId": 0,
      "fromCountryName": "string",
      "fromCityId": 0,
      "fromCityName": "string",
      "toCountryId": 0,
      "toCountryName": "string",
      "toCityId": 0,
      "toCityName": "string",
      "departureAirport": "string",
      "arrivalAirport": "string",
      "departureDate": "2026-12-13T13:36:24.540Z",
      "returnDepartureAirport": "string",
      "returnArrivalAirport": "string",
      "returnDate": "2026-12-13T13:36:24.540Z",
      "numberOfPeople": 0,
      "passengers": [
        {
          "id": 0,
          "flightBookingId": 0,
          "fullName": "string",
          "passportNumber": "string",
          "passengerType": 1,
          "baggages": [
            {
              "id": 0,
              "flightPassengerId": 0,
              "baggageType": 1,
              "quantity": 0,
              "weightPerItem": 0
            }
          ]
        }
      ],
      "createdAt": "2026-12-13T13:36:24.540Z",
      "updatedAt": "2026-12-13T13:36:24.540Z"
    }
  ]
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

GET
/api/FlightBookings/count


Parameters
Try it out
Name	Description
BookingType
integer($int32)
(query)
Available values : 1, 2, 3


--
TripType
integer($int32)
(query)
Available values : 1, 2


--
FromCountryId
integer($int32)
(query)
FromCountryId
FromCityId
integer($int32)
(query)
FromCityId
ToCountryId
integer($int32)
(query)
ToCountryId
ToCityId
integer($int32)
(query)
ToCityId
DepartureDateFrom
string($date-time)
(query)
DepartureDateFrom
DepartureDateTo
string($date-time)
(query)
DepartureDateTo
ReturnDateFrom
string($date-time)
(query)
ReturnDateFrom
ReturnDateTo
string($date-time)
(query)
ReturnDateTo
MinPeople
integer($int32)
(query)
MinPeople
MaxPeople
integer($int32)
(query)
MaxPeople
Language
string
(query)
Language
PageNumber
integer($int32)
(query)
PageNumber
PageSize
integer($int32)
(query)
PageSize
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

GET
/api/FlightBookings/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
language
string
(query)
Default value : en

en
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "id": 0,
    "bookingType": 1,
    "tripType": 1,
    "isIncludedTransferService": true,
    "fromCountryId": 0,
    "fromCountryName": "string",
    "fromCityId": 0,
    "fromCityName": "string",
    "toCountryId": 0,
    "toCountryName": "string",
    "toCityId": 0,
    "toCityName": "string",
    "departureAirport": "string",
    "arrivalAirport": "string",
    "departureDate": "2026-12-13T13:36:24.558Z",
    "returnDepartureAirport": "string",
    "returnArrivalAirport": "string",
    "returnDate": "2026-12-13T13:36:24.558Z",
    "numberOfPeople": 0,
    "passengers": [
      {
        "id": 0,
        "flightBookingId": 0,
        "fullName": "string",
        "passportNumber": "string",
        "passengerType": 1,
        "baggages": [
          {
            "id": 0,
            "flightPassengerId": 0,
            "baggageType": 1,
            "quantity": 0,
            "weightPerItem": 0
          }
        ]
      }
    ],
    "createdAt": "2026-12-13T13:36:24.558Z",
    "updatedAt": "2026-12-13T13:36:24.558Z"
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

PUT
/api/FlightBookings/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Request body

application/json
Example Value
Schema
{
  "id": 0,
  "bookingType": 1,
  "tripType": 1,
  "isIncludedTransferService": true,
  "fromCountryId": 0,
  "fromCityId": 0,
  "toCountryId": 0,
  "toCityId": 0,
  "departureAirport": "string",
  "arrivalAirport": "string",
  "departureDate": "2026-12-13T13:36:24.566Z",
  "returnDepartureAirport": "string",
  "returnArrivalAirport": "string",
  "returnDate": "2026-12-13T13:36:24.566Z",
  "numberOfPeople": 0,
  "passengers": [
    {
      "fullName": "string",
      "passportNumber": "string",
      "passengerType": 1,
      "baggages": [
        {
          "baggageType": 1,
          "quantity": 0,
          "weightPerItem": 0
        }
      ]
    }
  ]
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "id": 0,
    "bookingType": 1,
    "tripType": 1,
    "isIncludedTransferService": true,
    "fromCountryId": 0,
    "fromCountryName": "string",
    "fromCityId": 0,
    "fromCityName": "string",
    "toCountryId": 0,
    "toCountryName": "string",
    "toCityId": 0,
    "toCityName": "string",
    "departureAirport": "string",
    "arrivalAirport": "string",
    "departureDate": "2026-12-13T13:36:24.567Z",
    "returnDepartureAirport": "string",
    "returnArrivalAirport": "string",
    "returnDate": "2026-12-13T13:36:24.567Z",
    "numberOfPeople": 0,
    "passengers": [
      {
        "id": 0,
        "flightBookingId": 0,
        "fullName": "string",
        "passportNumber": "string",
        "passengerType": 1,
        "baggages": [
          {
            "id": 0,
            "flightPassengerId": 0,
            "baggageType": 1,
            "quantity": 0,
            "weightPerItem": 0
          }
        ]
      }
    ],
    "createdAt": "2026-12-13T13:36:24.567Z",
    "updatedAt": "2026-12-13T13:36:24.567Z"
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

DELETE
/api/FlightBookings/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}