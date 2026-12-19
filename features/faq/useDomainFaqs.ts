"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createDomainFaq,
  deleteDomainFaq,
  getDomainFaqAllLanguages,
  getDomainFaqs,
  updateDomainFaq,
} from "@/clientApi/domainFaqsApi";
import {
  CreateDomainFaqPayload,
  DomainFaqTarget,
  DomainFaqType,
  UpdateDomainFaqPayload,
} from "@/models/domainFaq";

function getTargetKeyPart(target: DomainFaqTarget): string {
  switch (target.domain) {
    case "flights":
      return "flights";
    case "hotels":
      return `hotels:${target.hotelId}`;
    case "trips":
      return `trips:${target.tripId}`;
    case "diving-courses":
      return `diving-courses:${target.courseId}`;
  }
}

export const DOMAIN_FAQS_QUERY_KEYS = {
  all: ["domainFaqs"] as const,
  list: (target: DomainFaqTarget, language = "en") =>
    ["domainFaqs", "list", getTargetKeyPart(target), language.toLowerCase()] as const,
  listAllLanguagesForTarget: (target: DomainFaqTarget) =>
    ["domainFaqs", "list", getTargetKeyPart(target)] as const,
  multiLang: (domain: DomainFaqType, id?: number) =>
    ["domainFaqs", "multiLang", domain, id] as const,
};

export function useDomainFaqsQuery(
  target: DomainFaqTarget | null,
  language = "en",
  enabled = true
) {
  const isValidTarget = Boolean(
    target &&
      (target.domain === "flights" ||
        (target.domain === "hotels" && target.hotelId > 0) ||
        (target.domain === "trips" && target.tripId > 0) ||
        (target.domain === "diving-courses" && Boolean(target.courseId)))
  );

  return useQuery({
    queryKey: target
      ? DOMAIN_FAQS_QUERY_KEYS.list(target, language)
      : ["domainFaqs", "disabled"],
    queryFn: () => getDomainFaqs(target!, language),
    enabled: enabled && isValidTarget,
    staleTime: 0,
  });
}

export function useDomainFaqAllLanguagesQuery(
  domain: DomainFaqType,
  id?: number,
  enabled = true
) {
  return useQuery({
    queryKey: DOMAIN_FAQS_QUERY_KEYS.multiLang(domain, id),
    queryFn: () => getDomainFaqAllLanguages(domain, id!),
    enabled: Boolean(id) && enabled,
    staleTime: 0,
  });
}

export function useCreateDomainFaqMutation(target: DomainFaqTarget | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateDomainFaqPayload) =>
      createDomainFaq(target!, payload),
    onSuccess: () => {
      if (target) {
        queryClient.invalidateQueries({
          queryKey: DOMAIN_FAQS_QUERY_KEYS.listAllLanguagesForTarget(target),
        });
      }
      queryClient.invalidateQueries({ queryKey: DOMAIN_FAQS_QUERY_KEYS.all });
    },
  });
}

export function useUpdateDomainFaqMutation(target: DomainFaqTarget | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateDomainFaqPayload) =>
      updateDomainFaq(target!.domain, payload),
    onSuccess: (_data, variables) => {
      if (target) {
        queryClient.invalidateQueries({
          queryKey: DOMAIN_FAQS_QUERY_KEYS.listAllLanguagesForTarget(target),
        });
        queryClient.invalidateQueries({
          queryKey: DOMAIN_FAQS_QUERY_KEYS.multiLang(target.domain, variables.id),
        });
      }
      queryClient.invalidateQueries({ queryKey: DOMAIN_FAQS_QUERY_KEYS.all });
    },
  });
}

export function useDeleteDomainFaqMutation(target: DomainFaqTarget | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteDomainFaq(target!.domain, id),
    onSuccess: () => {
      if (target) {
        queryClient.invalidateQueries({
          queryKey: DOMAIN_FAQS_QUERY_KEYS.listAllLanguagesForTarget(target),
        });
      }
      queryClient.invalidateQueries({ queryKey: DOMAIN_FAQS_QUERY_KEYS.all });
    },
  });
}
