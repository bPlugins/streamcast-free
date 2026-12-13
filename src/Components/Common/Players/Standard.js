import React, { useEffect, useRef, useState } from "react";
import { __ } from "@wordpress/i18n";
import { decodeEntities } from "@wordpress/html-entities";
import { PauseIcon, PlayIcon, VolumeUp, VolumeX } from "../../../utils/icons";
import pauseIcon from "../../../../public/images/Pause_circle_icon.png";
import playIcon from "../../../../public/images/Play_circle_icon.png";


// The Standard player's skins (other than B Circle) use this player. It is part of
// the plugin and keeps the width that was chosen for the player.
const Classic = ({ src, stationName, welcomeMessage, width, playerPosition }) => {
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
    // Load the stream again so it starts live, not where it stopped.
    audio.src = src;
    audio.volume = volume;
    audio.muted = muted;
    audio
      .play()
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
      className={`streamcast-classic align-${playerPosition || "center"}`}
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
  const playerPosition = "center";
  const skin = radioPlayer.skin || {};

  const audioRef = useRef(null);
  const [finalStreamURL, setFinalStreamURL] = useState("");

  // Handle .pls file parsing
  useEffect(() => {
    const getStreamURL = async () => {
      const ext = streamURL.split(".").pop();
      if (ext === "pls") {
        try {
          const response = await fetch(streamURL);
          const text = await response.text();
          const lines = text.split("\n");
          for (const line of lines) {
            if (line.toLowerCase().includes("file1=")) {
              const url = line.replace(/file1=/i, "").trim();
              setFinalStreamURL(url);
              return;
            }
          }
        } catch (error) {
          console.error("Error fetching the stream URL:", error);
        }
      } else {
        setFinalStreamURL(streamURL.trim());
      }
    };

    getStreamURL();
  }, [streamURL]);

  // Setup Plyr for b_circle
  useEffect(() => {
    if (skin.name === "b_circle" && finalStreamURL && audioRef.current) {
      const audio = document.querySelector(".streamcast_custom_circle audio");
      const player = new window.Plyr(audio, {
        controls: `
          <div class="plyr__controls">
            <button  
              class="plyr__control" 
              aria-label="Play or pause"
              data-plyr="play"
              aria-pressed="false"
            >
              <img src=${pauseIcon} alt="" class="icon--pressed" aria-hidden="true" />
              <img src=${playIcon} alt="" class="icon--not-pressed" aria-hidden="true" />
              <span class="label--pressed plyr__tooltip" role="tooltip">Pause</span>
              <span class="label--not-pressed plyr__tooltip" role="tooltip">Play</span>
            </button>
          </div>
        `,
      });

      player.on("ready", function () {
        const iconPressed = document.querySelector(".icon--pressed");
        const iconNotPressed = document.querySelector(".icon--not-pressed");
        let playing = true;

        player.on("pause", function () {
          player.play();
          if (playing) {
            player.muted = true;
            playing = false;
            iconNotPressed.style.display = "block";
            iconPressed.style.display = "none";
          } else {
            iconNotPressed.style.display = "none";
            iconPressed.style.display = "block";
            playing = true;
            player.muted = false;
          }
        });

        player.on("play", function () {
          if (player.volume === 0) {
            player.volume = 0.5;
          }
          if (playing) {
            player.muted = false;
          }
        });
      });
    }
  }, [skin, finalStreamURL]);

  return (
    <section
      className="standard-container"
      role="region"
      aria-label="Standard audio player"
    >
      {skin.name === "b_circle" ? (
        <div className="streamcast_custom_circle">
          <audio
            ref={audioRef}
            className="b_free"
            src={finalStreamURL}
            aria-label={`Audio stream for ${
              stationName
            }`}
          ></audio>
        </div>
      ) : (
        <Classic
          src={finalStreamURL}
          stationName={stationName}
          welcomeMessage={welcomeMessage}
          width={skin?.width}
          playerPosition={playerPosition}
        />
      )}
    </section>
  );
};

export default Standard;
