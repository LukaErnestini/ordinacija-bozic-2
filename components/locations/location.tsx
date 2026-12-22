"use client";

import { MapPin, Phone, Clock, Mail, Navigation } from "lucide-react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import ScrollGallery from "../scroll-gallery";
import { tinaField } from "tinacms/dist/react";
import { LocationQuery } from "@/tina/__generated__/types";

/**
 * Driving directions to the Štorje surgery via the main road.
 *
 * Google's default route can use a narrow village lane, so the link passes
 * through a via-point on the preferred approach. The clinic checked the route
 * from both directions on 2026-09-18. The destination uses coordinates so that
 * Google does not re-geocode the address.
 *
 * Set STORJE_ROUTE_VALIDATED to false to hide the button if routing changes.
 */
const STORJE_ROUTE_VALIDATED = true;

const STORJE_WAYPOINT = "45.737144,13.929273";
const STORJE_DESTINATION = "45.7378808,13.9301961";
const STORJE_DIRECTIONS_URL =
  `https://www.google.com/maps/dir/?api=1` +
  `&destination=${encodeURIComponent(STORJE_DESTINATION)}` +
  `&waypoints=${encodeURIComponent(STORJE_WAYPOINT)}` +
  `&travelmode=driving`;

export function LocationComponent(data: LocationQuery) {
  const location = data.location;
  const { images, label, addressStructured, phone, officeHours, mail, googleMapsEmbedSrc } = location;
  const isStorje = label?.toLowerCase().includes("štorje") ?? false;
  return (
    <div>
      {/* Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {images && (
            <div
              className="relative rounded-xl overflow-hidden"
              data-tina-field={tinaField(location, "images")}
            >
              <ScrollGallery
                interval={5000}
                className="w-full h-full"
                images={images.filter((i): i is string => !!i)}
              />
            </div>
          )}

          <div className="space-y-8">
            <h2
              className="text-3xl font-bold"
              data-tina-field={tinaField(location, "label")}
            >
              {label}
            </h2>

            {/* Contact Information */}
            <div className="grid gap-6 xs:grid-cols-2 items-start">
              <div
                className="flex gap-3"
                data-tina-field={tinaField(location, "addressStructured")}
              >
                <MapPin className="w-5 h-5 mt-1 text-primary" />
                <div>
                  {addressStructured && (
                    <>
                      <div>{addressStructured.street}</div>
                      <div>
                        {addressStructured.postalCode} {addressStructured.city}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div
                className="flex gap-3"
                data-tina-field={tinaField(location, "phone")}
              >
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  {phone.map((number) => (
                    <a
                      key={number}
                      href={`tel:${number}`}
                      className="block hover:text-primary transition-colors"
                    >
                      {number}
                    </a>
                  ))}
                </div>
              </div>

              <div
                className="flex gap-3"
                data-tina-field={tinaField(location, "mail")}
              >
                <Mail className="w-5 h-5 text-primary" />
                <a
                  href={`mailto:${mail}`}
                  className="hover:text-primary transition-colors break-all"
                >
                  {mail}
                </a>
              </div>

              <div
                className="flex gap-3"
                data-tina-field={tinaField(location, "officeHours")}
              >
                <Clock className="w-5 h-5 mt-1 text-primary" />
                <TinaMarkdown content={officeHours} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          className="h-[400px] rounded-xl overflow-hidden"
          data-tina-field={tinaField(location, "googleMapsEmbedSrc")}
        >
          <iframe
            src={googleMapsEmbedSrc}
            title={`Zemljevid – ${label}`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {isStorje && STORJE_ROUTE_VALIDATED && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
            <div className="flex gap-4">
              <Navigation className="w-6 h-6 shrink-0 text-amber-700 mt-0.5" />
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-800">
                  Priporočena pot do ordinacije
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Navigacija vas lahko usmeri po ožji vaški cesti. Priporočamo
                  pot po glavni cesti – povezava spodaj vas vodi po njej.
                </p>
                <a
                  href={STORJE_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm sm:btn-md"
                >
                  <Navigation className="w-4 h-4" />
                  Odpri navigacijo po glavni cesti
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
