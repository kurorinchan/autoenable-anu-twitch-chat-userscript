// ==UserScript==
// @name        Auto-enable Anu twitch chat overlay
// @namespace   https://github.com/kurorinchan/autoenable-anu-twitch-chat-userscript
// @version     1.0.0
// @match       https://www.twitch.tv/*
// @grant       none
// @author      kurorinchan
// @license     MIT
// ==/UserScript==

'use strict';

const MAX_ATTEMPTS = 10;
const INTERVAL_MS = 1000;
let attempts = 0;

function overlayIsActive() {
  return document.getElementsByClassName('anu-chat-overlay-active').length > 0;
}

function tryToggle() {
  attempts++;

  if (overlayIsActive()) {
    clearInterval(timer);
    return;
  }

  const toggleDiv = document.getElementById('anu-chat-overlay-toggle');
  if (toggleDiv) {
    toggleDiv.click();
  }

  if (overlayIsActive() || attempts >= MAX_ATTEMPTS) {
    clearInterval(timer);
  }
}

const timer = setInterval(tryToggle, INTERVAL_MS);
tryToggle();
