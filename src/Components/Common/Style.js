import { getTypoCSS, isValidCSS } from "../../../../bpl-tools/utils/getCSS";
import { safeUrl, safeValue } from "../../utils/safeCss";
import radioBg from "../../../public/images/radio-bg.jpg";

const Style = ({ attributes, id }) => {
  const { radioPlayer = {}, radioStyles = {} } = attributes;
  const { playerType, playerPosition } = radioPlayer;
  const {
    playerWidth = "100%",
    ultimate = {},
    backgroundColor = "#f09f8b",
    echoStream = {},
    stationName = {},
    artistFmName = {},
    playBtnColor = "red",
    timeStamp = {},
  } = radioStyles;
  const {
    playerColors = "theme",
    playerOverlayColor = "rgba(15,17,21,0.5)",
    thumbnailBorderColor = "rgba(255, 255, 255, 0.2)",
    contentColor = "#fff",
    progressActiveColor = "orangered",
    buttonHoverColor = "orangered",
    visualizerColor = "orangered",
    playerBackgroundImg = "",
  } = ultimate;

  // Everything below goes into a <style> block, so each value is cleaned first.
  const safePlayerWidth = safeValue(playerWidth, "100%");
  const safeOverlayColor = safeValue(playerOverlayColor, "rgba(15,17,21,0.5)");
  const safeBorderColor = safeValue(thumbnailBorderColor, "rgba(255, 255, 255, 0.2)");
  const safeContentColor = safeValue(contentColor, "#fff");
  const safeProgressColor = safeValue(progressActiveColor, "orangered");
  const safeHoverColor = safeValue(buttonHoverColor, "orangered");
  const safeVisualizerColor = safeValue(visualizerColor, "orangered");

  if (
    ![
      "ultimate",
      "advanced",
      "minimal",
      "standard",
      "echoStream",
      "auroraPlay",
      "wooden",
    ].includes(playerType)
  )
    return null;

  const mainPlayer = `#${id}`;
  const minimalPlayer = `${mainPlayer} .minimal`;
  const minimalContainer = `${mainPlayer} .minimalContainer`;
  const advancedPlayer = `${mainPlayer} .advanced-player`;
  const ultimatePlayer = `${mainPlayer} .ultimate-container`;
  const bCirclePlayer = `${mainPlayer} .streamcast_custom_circle`;
  const echoStreamPlayer = `${mainPlayer} .echoStream`;
  const woodenPlayer = `${mainPlayer} .woodenPlayer`;
  const woodenContentBox = `${mainPlayer} .woodenContainer .contentBox`;
  const echoStreamContainer = `${echoStreamPlayer} .echoStream__container`;
  const echoStreamControls = `${echoStreamContainer} .echoStream__content .echoStream__controls`;

  const auroraPlay = `${mainPlayer} .auroraPlay`;
  const auroraAudioDetails = `${mainPlayer} .details-play-pause`;
  const auroraAudioStuff = `${auroraPlay} .audio-stuff`;

  // Default styles applied to all themes
  const defaultStyles = `
        ${getTypoCSS("", stationName?.typo)?.googleFontLink}
        ${getTypoCSS("", artistFmName?.typo)?.googleFontLink}
        ${getTypoCSS("", timeStamp?.typo)?.googleFontLink}
		${getTypoCSS(`${auroraAudioDetails} .details h3`, stationName?.typo).styles}
		${getTypoCSS(`${auroraAudioDetails} .details p`, artistFmName?.typo).styles}
		${
      getTypoCSS(
        `${echoStreamContainer} .echoStream__content .echoStream__info h1`,
        stationName?.typo
      ).styles
    }
		${
      getTypoCSS(
        `${echoStreamContainer} .echoStream__content .echoStream__info p`,
        artistFmName?.typo
      ).styles
    }
		${getTypoCSS(`${woodenContentBox} .title`, stationName?.typo).styles}
		${getTypoCSS(`${woodenContentBox} .info .time`, timeStamp?.typo).styles}

    `;

  const ultimateCustom = `
            ${ultimatePlayer} #bRadioPlayer {
                width: ${safePlayerWidth};
                background-color: ${safeOverlayColor};
            }
            ${ultimatePlayer} #bRadioPlayer .imageHolder img {
                border-color: ${safeBorderColor};
            }
            ${ultimatePlayer} #bRadioPlayer button svg,
            ${ultimatePlayer} #bRadioPlayer svg:active,
            ${ultimatePlayer} #bRadioPlayer svg:focus {
                fill: ${safeContentColor};
            }
            ${ultimatePlayer} #bRadioPlayer .text p,
            ${ultimatePlayer} #bRadioPlayer .rangeControls span {
                color: ${safeContentColor};
            }
            ${ultimatePlayer} #bRadioPlayer button svg:hover {
                fill: ${safeHoverColor};
            }
            ${ultimatePlayer} #bRadioPlayer .audioControl button.live svg {
                -webkit-animation: cngBlinking 2s infinite; animation: cngBlinking 2s infinite;
            }
            
            ${ultimatePlayer} #bRadioPlayer input[type='range'] {
                background: linear-gradient(90deg, ${safeProgressColor} 50%, white 50%);
            }

            ${ultimatePlayer} .bRadioPlayer input[type='range']::-webkit-slider-thumb {
                background: ${safeProgressColor};
            }
            ${ultimatePlayer} .bRadioPlayer input[type='range']::-moz-range-thumb {
                background: ${safeProgressColor};
            }
            ${ultimatePlayer} .bRadioPlayer .visualizerCircle .visualizerCircleEl {
                background-image: linear-gradient(to bottom, ${safeVisualizerColor}, transparent);
            }

            @-webkit-keyframes cngBlinking {
            0% {
                fill: ${safeContentColor};
            }
            50% {
                fill: ${safeHoverColor};
            }
            100% {
                fill: ${safeContentColor};
            } }
            }
            @keyframes cngBlinking {
            0% {
                fill: ${safeContentColor};
            }
            50% {
                fill: ${safeHoverColor};
            }
            100% {
                fill: ${safeContentColor};
            } }
            }
    `;

  // Theme-specific styles
  const themes = {
    minimal: `
            ${minimalPlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
        `,
    standard: `
            ${bCirclePlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${bCirclePlayer} .plyr__control {
                ${isValidCSS("width", playerWidth)}
            }
        `,
    ultimate: ` 
           ${ultimatePlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${ultimatePlayer} #bRadioPlayer{
                ${safeUrl(playerBackgroundImg?.url) ? `background-image: url('${safeUrl(playerBackgroundImg?.url)}');` : ""}
                ${isValidCSS("width", playerWidth)}
            }
        `,
    advanced: `
           ${advancedPlayer} {
                background: ${safeValue(backgroundColor, "#f09f8b")};
           }
        `,
    echoStream: `
            ${echoStreamPlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${echoStreamContainer} {
                ${isValidCSS("width", playerWidth)}
                background-image: url('${safeUrl(echoStream?.bgImg?.url ?? radioBg) || safeUrl(radioBg)}');
                backdrop-filter: blur(${Number(echoStream?.blur) || 0}px);
            }
            ${echoStreamContainer} .echoStream__content .echoStream__info h1 {
                ${isValidCSS("color", stationName?.color)}
            }
            ${echoStreamContainer} .echoStream__content .echoStream__info p {
                ${isValidCSS("color", artistFmName?.color)}
            }
            ${echoStreamPlayer} .echoStream__volume-control button svg, ${echoStreamContainer} button svg, ${echoStreamControls} .echoStream__live-indicator span:last-child  {
                ${isValidCSS("color", radioStyles?.contentColor)}
            }
            ${echoStreamPlayer} .echoStream__bg-blur {
                filter: blur(${Number(echoStream?.blur) || 0}px);
            }

            ${echoStreamContainer} .echoStream__content .echoStream__play-button svg {
                ${isValidCSS("color", playBtnColor)}
            }
        `,
    auroraPlay: `  
            ${auroraPlay} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${auroraPlay} .auroraContainer {
                ${isValidCSS("width", playerWidth)}
                ${isValidCSS("background-color", backgroundColor)}
            }
            ${auroraAudioDetails} .play-pause-btn {
                ${isValidCSS("border-color", radioStyles.contentColor)}
            }
            ${auroraAudioDetails} .details h3 {
                ${isValidCSS("color", stationName?.color)}
            }
            ${auroraAudioDetails} .details p {
                ${isValidCSS("color", artistFmName?.color)}
            }
            ${auroraAudioStuff} .details-play-pause .play-pause-btn svg, ${auroraAudioStuff} .volume-audioTime .vol-and-share-btn svg, ${auroraAudioStuff} .volume-audioTime .currentTime .time {
                ${isValidCSS("color", radioStyles?.contentColor)}
            }

        `,
    wooden: `
            ${woodenPlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${woodenPlayer} .woodenContainer {
                ${isValidCSS("width", playerWidth)}
                ${isValidCSS("background-color", backgroundColor)}
            }
            ${woodenContentBox} .title{
                ${isValidCSS("color", stationName?.color)}
                ${isValidCSS("background-color", stationName?.bgColor)}
                transition: all 0.3s ease-in-out;
            }
            ${woodenContentBox} .title:hover {
                ${isValidCSS("color", stationName?.hoverColor)}
                ${isValidCSS("background-color", stationName?.hoverBgColor)}
            }
            ${woodenContentBox} .woodenControls .play-pause-btn svg, ${woodenContentBox} .woodenControls .toggleVol svg, ${woodenContentBox} .info .wooden-live-indicator  {
                ${isValidCSS("color", radioStyles?.contentColor)}
            }
            ${woodenContentBox} .woodenControls input::-webkit-slider-runnable-track {
                ${isValidCSS("background-color", radioStyles?.contentColor)}
            }
            ${woodenContentBox} .woodenControls  input::-webkit-slider-thumb {
                ${isValidCSS("background-color", radioStyles?.contentColor)}
            }
            ${woodenContentBox} .info .time {
                ${isValidCSS("color", timeStamp?.color)}
                ${isValidCSS("background-color", timeStamp?.bgColor)}
                transition: all 0.3s ease-in-out;
            }
            ${woodenContentBox} .info .time:hover {
                ${isValidCSS("color", timeStamp?.hoverColor)}
                ${isValidCSS("background-color", timeStamp?.hoverBgColor)}
            }
        `,
  };

  const appliedStyles = themes[playerType] || "";
  const appliedUltimateCustom = playerColors === "custom" ? ultimateCustom : "";

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: defaultStyles + appliedStyles + appliedUltimateCustom,
      }}
    />
  );
};

export default Style;
