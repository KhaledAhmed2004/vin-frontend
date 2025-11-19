'use client';

import { useEffect } from 'react';
import Tracker from '@openreplay/tracker';
import trackerAssist from '@openreplay/tracker-assist';

let tracker: Tracker | null = null;

const OpenReplayTracker: React.FC = () => {
  useEffect(() => {
    // Initialize tracker only once
    if (!tracker && typeof window !== 'undefined') {
      tracker = new Tracker({
        projectKey: process.env.NEXT_PUBLIC_OPENREPLAY_PROJECT_KEY || "",
        // Optional configurations
        __DISABLE_SECURE_MODE: process.env.NODE_ENV === 'development',
        respectDoNotTrack: true,
        obscureTextEmails: true,
        obscureTextNumbers: false,
        obscureInputEmails: true,
      });

      // Add tracker assist for user support features
      tracker.use(trackerAssist());

      // Start tracking
      tracker.start();

      console.log('OpenReplay tracker initialized');
    }
  }, []);

  return null;
};

export default OpenReplayTracker;