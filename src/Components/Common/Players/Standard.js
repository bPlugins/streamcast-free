import React, { useEffect, useRef, useState } from "react";
import { __, sprintf } from "@wordpress/i18n";
import { escapeAttribute, escapeHTML } from "@wordpress/escape-html";
import { decodeEntities } from "@wordpress/html-entities";
import { PauseIcon, PlayIcon, VolumeUp, VolumeX } from "../../../utils/icons";
import pauseIcon from "../../../../public/images/Pause_circle_icon.png";
import playIcon from "../../../../public/images/Play_circle_icon.png";


// The address of the stream: the stream URL itself, or for a .pls playlist the first entry (File1=) of the playlist.
// The playlist is fetched only when the visitor presses Play.
const isPlaylistURL = (url = "") => /\.pls(\?|#|$)/i.test(String(url).trim());

const resolveStreamURL = async (url = "") => {
  const text = String(url).trim();
  if (!isPlaylistURL(text)) {
    return text;
  }
  try {
    const response = await fetch(text);
    const body = await response.text();
    for (const line of body.split("\n")) {
      if (/^\s*file1=/i.test(line)) {
        return line.replace(/^\s*file1=/i, "").trim();
      }
    }
  } catch (error) {
    // The playlist could not be read.
  }
  return "";
};


// The Standard player's skins (other than B Circle) use this player. It is part of
// the plugin and keeps the width that was chosen for the player.
const Classic = ({ src, stationName, welcomeMessage, width }) => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  // A new stream URL stops the old one.
  useEffect(() => {
    stop();
  }, [src]);

  const stop = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    setPlaying(false);
    setLoading(false);
  };

  const play = () => {
    const audio = audioRef.current;
    if (!audio || !src) return;
    setError(false);
    setLoading(true);
    // A .pls playlist is read only now, when the visitor presses Play.
    resolveStreamURL(src)
      .then((url) => {
        if (!url) throw new Error("No stream");
        // Load the stream again so it starts live, not where it stopped.
        audio.src = url;
        audio.volume = volume;
        audio.muted = muted;
        return audio.play();
      })
      .then(() => {
        setPlaying(true);
        setLoading(false);
      })
      .catch(() => {
        setPlaying(false);
        setLoading(false);
        setError(true);
      });
  };

  const message = error
    ? __("The stream could not be played.", "streamcast")
    : loading
    ? __("Connecting…", "streamcast")
    : decodeEntities(welcomeMessage || "");

  const parsedWidth = parseInt(width, 10);
  const style = {
    width: parsedWidth ? `${Math.max(parsedWidth, 280)}px` : undefined,
  };

  return (
    <div
      className="streamcast-classic streamcast-align-center"
      style={style}
    >
      <button
        type="button"
        className="streamcast-classic__play"
        onClick={() => (playing || loading ? stop() : play())}
        aria-label={playing || loading ? __("Stop", "streamcast") : __("Play", "streamcast")}
      >
        {playing || loading ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
      </button>
      <div className="streamcast-classic__info">
        <span className="streamcast-classic__title">{decodeEntities(stationName || "")}</span>
        {message && (
          <span className="streamcast-classic__message" aria-live="polite">
            {message}
          </span>
        )}
      </div>
      {playing && <span className="streamcast-classic__live">{__("Live", "streamcast")}</span>}
      <div className="streamcast-classic__volume">
        <button
          type="button"
          className="streamcast-classic__mute"
          onClick={() => setMuted(!muted)}
          aria-label={muted ? __("Unmute", "streamcast") : __("Mute", "streamcast")}
        >
          {muted || volume === 0 ? <VolumeX aria-hidden="true" /> : <VolumeUp aria-hidden="true" />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={muted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            setMuted(false);
          }}
          aria-label={__("Volume", "streamcast")}
        />
      </div>
      <audio ref={audioRef} preload="none" />
    </div>
  );
};

const Standard = ({ attributes, id, fetchedStationName }) => {
  const { radioPlayer } = attributes;
  const {
    streamURL = "",
    stationName,
    welcomeMessage,
  } = radioPlayer;
  // The free player is centred; the position is a StreamCast Pro setting.
  const skin = radioPlayer.skin || {};
  const skinName = skin.name;
  const streamText = typeof streamURL === "string" ? streamURL.trim() : "";

  const audioRef = useRef(null);
  const circleRef = useRef(null);

  // Set up Plyr for the B Circle skin. Nothing is downloaded before Play: the audio has preload="none", and a .pls
  // playlist is read when Play is pressed.
  useEffect(() => {
    const audio = audioRef.current;
    const container = circleRef.current;
    if (skinName !== "b_circle" || !streamText || !audio || !container || !window.Plyr) {
      return;
    }

    // The address that plays: known now for a stream URL, read from the playlist on the first Play for a .pls.
    let streamSrc = isPlaylistURL(streamText) ? "" : streamText;
    if (streamSrc) {
      audio.src = streamSrc;
    }

    const player = new window.Plyr(audio, {
      controls: `
        <div class="plyr__controls">
          <button
            class="plyr__control"
            aria-label="${escapeAttribute(__("Play or pause", "streamcast"))}"
            data-plyr="play"
            aria-pressed="false"
          >
            <img src="${escapeAttribute(pauseIcon)}" alt="" class="icon--pressed" aria-hidden="true" />
            <img src="${escapeAttribute(playIcon)}" alt="" class="icon--not-pressed" aria-hidden="true" />
            <span class="label--pressed plyr__tooltip" role="tooltip">${escapeHTML(__("Pause", "streamcast"))}</span>
            <span class="label--not-pressed plyr__tooltip" role="tooltip">${escapeHTML(__("Play", "streamcast"))}</span>
          </button>
        </div>
      `,
    });

    // Play with no address loaded (the first Play of a .pls, or Play after a pause) loads the stream first, so a
    // stream always starts live.
    const onPlayClick = (event) => {
      if (!event.target.closest('[data-plyr="play"]') || !audio.paused || audio.getAttribute("src")) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      (streamSrc ? Promise.resolve(streamSrc) : resolveStreamURL(streamText)).then((url) => {
        if (!url) return;
        streamSrc = url;
        audio.src = url;
        player.play();
      });
    };
    container.addEventListener("click", onPlayClick, true);

    // Pause stops the download of the live stream.
    player.on("pause", () => {
      audio.removeAttribute("src");
      audio.load();
    });
    player.on("play", () => {
      if (player.volume === 0) {
        player.volume = 0.5;
      }
    });

    return () => {
      container.removeEventListener("click", onPlayClick, true);
      player.destroy();
    };
  }, [skinName, streamText]);

  return (
    <section
      className="standard-container"
      role="region"
      aria-label={__("Standard audio player", "streamcast")}
    >
      {skinName === "b_circle" ? (
        <div className="streamcast_custom_circle" ref={circleRef}>
          <audio
            ref={audioRef}
            className="b_free"
            preload="none"
            aria-label={sprintf(
              /* translators: %s: station name */
              __("Audio stream for %s", "streamcast"),
              stationName
            )}
          ></audio>
        </div>
      ) : (
        <Classic
          src={streamText}
          stationName={stationName}
          welcomeMessage={welcomeMessage}
          width={skin?.width}
        />
      )}
    </section>
  );
};

export default Standard;
