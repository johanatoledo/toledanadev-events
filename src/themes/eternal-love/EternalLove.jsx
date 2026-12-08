
"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import InteractiveEnvelope from "@/components/invitations/InteractiveEnvelope";
import MusicPlayer from "@/components/invitations/MusicPlayer";
import EventCountdown from "@/components/invitations/EventCountdown";
import LoveStory from "@/components/invitations/LoveStory";
import PhotoGallery from "@/components/invitations/PhotoGallery";
import EventLocations from "@/components/invitations/EventLocations";
import EventTimeline from "@/components/invitations/EventTimeline";
import DressCode from "@/components/invitations/DressCode";
import GiftRegistry from "@/components/invitations/GiftRegistry";
import InvitationFooter from "@/components/invitations/InvitationFooter";

import useEventMusic from "@/hooks/useEventMusic";
import WeddingHero from "./components/WeddingHero";

import "./eternalLove.css";

export default function EternalLove({ event }) {
  const [isOpened, setIsOpened] = useState(
    !event.features.interactiveCover
  );

  const mainRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const musicSource = event.features.musicPlayer
    ? event.media.music
    : null;

  const musicController = useEventMusic(musicSource);

  function handleOpening() {
    if (musicSource) {
      void musicController.playMusic();
    }
  }

  function handleOpenInvitation() {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    setIsOpened(true);
  }

  const themeStyles = {
    "--event-primary": event.appearance.primaryColor,
    "--event-secondary": event.appearance.secondaryColor,
    "--event-background": event.appearance.backgroundColor,
    "--event-botanical": event.appearance.botanicalColor,
    "--event-text": event.appearance.textColor,
    "--event-paper-texture": event.media.decorations?.paperTexture
      ? `url("${event.media.decorations.paperTexture}")`
      : "none",
  };

  return (
    <div className="eternal-love-theme" style={themeStyles}>

      <MusicPlayer
        source={musicSource}
        controller={musicController}
        visible={isOpened}
      />

      <AnimatePresence mode="wait">

        {!isOpened ? (
          <motion.div
            key="envelope"
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
          >
            <InteractiveEnvelope
              event={event}
              onOpening={handleOpening}
              onOpen={handleOpenInvitation}
            />
          </motion.div>
        ) : (
          <motion.main
            key="invitation"
            ref={mainRef}
            tabIndex={-1}
            initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
            onAnimationComplete={() => {
              mainRef.current?.focus({ preventScroll: true });
            }}
            className="outline-none"
          >

            <WeddingHero event={event} />

            {event.features.countdown && (
              <EventCountdown event={event} />
            )}

            {event.features.story && (
              <LoveStory story={event.story} />
            )}

            {event.features.gallery && (
              <PhotoGallery images={event.media.gallery} />
            )}

            {event.features.locations && (
              <EventLocations locations={event.locations} />
            )}

            {event.features.timeline && (
              <EventTimeline schedule={event.schedule} />
            )}

            {event.features.dressCode && (
              <DressCode dressCode={event.dressCode} />
            )}

            {event.features.giftRegistry && (
              <GiftRegistry gifts={event.gifts} />
            )}

            <InvitationFooter event={event} />

          </motion.main>
        )}

      </AnimatePresence>

    </div>
  );
}
