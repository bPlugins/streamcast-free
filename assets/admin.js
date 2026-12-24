(function ($) {
  $(document).ready(function () {
    // Copy Quick Embed Shortcode
    $(document).on("click", ".streamcast_shortcode_copy_btn", function (e) {
      e.preventDefault();
      const $btn = $(this);
      const text = $btn.data("shortcode") || $btn.data("clipboard-text");
      const $textSpan = $btn.find(".streamcast-copy-text");
      const originalText = $textSpan.length ? $textSpan.text() : "";

      if (!text) return;

      const i18n = window.streamcastAdmin || {};

      const performFeedback = (copied = true) => {
        $btn.toggleClass("copied", copied);
        if ($textSpan.length) {
          $textSpan.text(copied ? i18n.copied || "Copied!" : i18n.copyFailed || "Press Ctrl+C to copy");
          setTimeout(() => {
            $btn.removeClass("copied");
            $textSpan.text(originalText);
          }, 2000);
        } else {
          // Fallback if no span, maybe a tooltip or just a class
          setTimeout(() => {
            $btn.removeClass("copied");
          }, 2000);
        }
      };

      const copyWithInput = () => {
        const tempInput = document.createElement("input");
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        let copied = false;
        try {
          copied = document.execCommand("copy");
        } catch (error) {
          copied = false;
        }
        document.body.removeChild(tempInput);
        performFeedback(copied);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => performFeedback(true), copyWithInput);
      } else {
        copyWithInput();
      }
    });
  });
})(jQuery);