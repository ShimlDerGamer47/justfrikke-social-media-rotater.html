document.addEventListener("DOMContentLoaded", () => {
  try {
    const params = new URLSearchParams(window.location.search);
    const minutes =
      parseInt(params.get("minuten")?.replace(",", ".") ?? "10", 10) *
      60 *
      1000;

    const html = document.documentElement;
    const body = document.body;

    const fontFamilyVar = "--font-family-var";
    const robotoBold = getComputedStyle(html)
      .getPropertyValue(fontFamilyVar)
      .trim();

    const copy = "copy";
    const dragstart = "dragstart";
    const keydown = "keydown";
    const select = "select";

    const def = "default";
    const none = "none";

    const zero = 0;
    const one = 1;
    const hidden = "hidden";
    const visible = "visible";

    function bodyToken() {
      const eventArray = [copy, dragstart, keydown, select];

      eventArray.forEach((event) => {
        if (!event) return;

        body.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold) {
        Object.assign(body.style, {
          fontFamily: robotoBold,
          WebkitUserSelect: none,
          userSelect: none,
          cursor: def,
          pointerEvents: none,
        });
      }
    }
    bodyToken();

    const diamond = "#";
    const get = (id) =>
      document.getElementById(id) || document.querySelector(diamond + id);

    const mainDiv = get("mainContainerId");

    const discordImgBackgroundHOneDiv = get(
      "discordImgBackgroundHOneContainerId",
    );

    const discordImgBackgroundDiv = get("discordImgBackgroundContainerId");
    const discordBackgroundDiv = get("discordBackgroundContainerId");
    const discordImg = get("discordImgId");

    const discordHOneDiv = get("discordHOneContainerId");
    const discordTitleHOne = get("discordTitleHOneId");

    const tikTokImgBackgroundHOneDiv = get(
      "tikTokImgBackgroundHOneContainerId",
    );

    const tikTokImgBackgroundDiv = get("tikTokImgBackgroundContainerId");
    const tikTokBackgroundDiv = get("tikTokBackgroundContainerId");
    const tikTokImg = get("tikTokImgId");

    const tikTokHOneDiv = get("tikTokHOneContainerId");
    const tikTokTitleHOne = get("tikTokTitleHOneId");

    const instagramImgBackgroundHOneDiv = get(
      "instagramImgBackgroundHOneContainerId",
    );

    const instagramImgBackgroundDiv = get("instagramImgBackgroundContainerId");
    const instagramBackgroundDiv = get("instagramBackgroundContainerId");
    const instagramImg = get("instagramImgId");

    const instagramHOneDiv = get("instagramHOneContainerId");
    const instagramHOne = get("instagramHOneId");

    function elementSecurityToken() {
      const clear = "";

      const discordServerName = "JustFrikke - Community";
      const tiktokName = "justfrikke";
      const instagramName = "justfrikke";

      if (discordHOneDiv && discordTitleHOne) {
        discordTitleHOne.innerText = clear;

        discordTitleHOne.textContent = discordServerName;
      }

      if (tikTokHOneDiv && tikTokTitleHOne) {
        tikTokTitleHOne.innerText = clear;

        tikTokTitleHOne.textContent = tiktokName;
      }

      if (instagramHOneDiv && instagramHOne) {
        instagramHOne.innerText = clear;

        instagramHOne.textContent = instagramName;
      }

      const elementArray = [
        mainDiv,
        discordImgBackgroundHOneDiv,
        discordImgBackgroundDiv,
        discordBackgroundDiv,
        discordImg,
        discordHOneDiv,
        discordTitleHOne,
        tikTokImgBackgroundHOneDiv,
        tikTokImgBackgroundDiv,
        tikTokBackgroundDiv,
        tikTokImg,
        tikTokHOneDiv,
        tikTokTitleHOne,
        instagramImgBackgroundHOneDiv,
        instagramImgBackgroundDiv,
        instagramImg,
        instagramHOneDiv,
        instagramHOne,
      ];
      const eventArray = [copy, dragstart, keydown, select];

      elementArray.forEach((element) => {
        if (!element) return;

        eventArray.forEach((event) => {
          if (!event) return;

          element.addEventListener(event, (e) => e.preventDefault());
        });
      });

      elementArray.filter(Boolean).forEach((element) => {
        if (!element) return;

        if (robotoBold) {
          Object.assign(element.style, {
            fontFamily: robotoBold,
            WebkitUserSelect: none,
            userSelect: none,
            cursor: def,
            pointerEvents: none,
          });
        }
      });
    }
    elementSecurityToken();

    function elementTransitionToken() {
      const elementArray = [
        discordBackgroundDiv,
        discordTitleHOne,
        tikTokBackgroundDiv,
        tikTokTitleHOne,
        tikTokTitleHOne,
        instagramBackgroundDiv,
        instagramHOne,
      ].filter(Boolean);

      const transitionTimeProperty = 1.5;
      const transitionProperty = `transform ${transitionTimeProperty}s cubic-bezier(0.445, 0.05, 0.55, 0.95),
      visibility ${transitionTimeProperty}s cubic-bezier(0.445, 0.05, 0.55, 0.95),
      opacity ${transitionTimeProperty}s cubic-bezier(0.445, 0.05, 0.55, 0.95),
      filter ${transitionTimeProperty}s cubic-bezier(0.445, 0.05, 0.55, 0.95)`;

      elementArray.forEach((element) => {
        if (!element) return;

        element.style.transition = transitionProperty;
      });
    }

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    async function soicalMediaRotatedToken() {
      const elementArray = [
        discordBackgroundDiv,
        discordTitleHOne,
        tikTokBackgroundDiv,
        tikTokTitleHOne,
        instagramBackgroundDiv,
        instagramHOne,
      ].filter(Boolean);

      let breatheBlur = 10;
      let breatheDirection = 1;

      const delay = minutes;
      const duration = 1000;
      const loading = 300;

      const transfromName = "transform";

      const translateInImgProperty = "translateX(0px)";
      const translateOutImgProperty = "translateX(-800px)";

      const rotatedInImgProperty = "rotate(0deg)";
      const rotatedOutImgProperty = "rotate(-360deg)";

      const transfromInImgProperty = `${translateInImgProperty} ${rotatedInImgProperty}`;
      const transfromOutImgProperty = `${translateOutImgProperty} ${rotatedOutImgProperty}`;

      const translateInTextProperty = "translateX(0px)";
      const translateOutTextProperty = "translateX(-800px)";

      [discordBackgroundDiv, discordTitleHOne]
        .filter(Boolean)
        .forEach((element) => {
          if (!element) return;

          element.style.visibility = hidden;
          element.style.opacity = zero;
        });

      [tikTokBackgroundDiv, tikTokTitleHOne]
        .filter(Boolean)
        .forEach((element) => {
          if (!element) return;

          element.style.visibility = hidden;
          element.style.opacity = zero;
        });

      [instagramBackgroundDiv, instagramHOne]
        .filter(Boolean)
        .forEach((element) => {
          if (!element) return;

          element.style.visibility = hidden;
          element.style.opacity = zero;
        });

      discordBackgroundDiv.style.transform = transfromOutImgProperty;
      discordTitleHOne.style.transform = translateOutTextProperty;

      await wait(loading);

      elementTransitionToken();

      function randomFilterColorToken() {
        const rOne = Math.floor(Math.random() * 256);
        const gOne = Math.floor(Math.random() * 256);
        const bOne = Math.floor(Math.random() * 256);

        const rTwo = Math.floor(Math.random() * 256);
        const gTwo = Math.floor(Math.random() * 256);
        const bTwo = Math.floor(Math.random() * 256);

        breatheBlur += breatheDirection * 1;
        if (breatheBlur >= 10) breatheDirection = -1;
        if (breatheBlur <= 7) breatheDirection = 1;

        const filterRandomColor = `
          drop-shadow(0 0 2.5px rgba(0, 0, 0, 0.25))
          drop-shadow(0 0 ${breatheBlur}px rgba(${rOne}, ${gOne}, ${bOne}, 0.8))
          drop-shadow(0 0 ${breatheBlur}px rgba(${rTwo}, ${gTwo}, ${bTwo}, 0.8))
          drop-shadow(0 0 5px rgba(255, 255, 255, 0.5))
        `;

        elementArray.forEach((element) => {
          if (!element) return;

          element.style.filter = filterRandomColor;
        });
      }
      randomFilterColorToken();
      setInterval(randomFilterColorToken, 1000);

      discordBackgroundDiv.style.transform = transfromInImgProperty;
      discordBackgroundDiv.style.visibility = visible;
      discordBackgroundDiv.style.opacity = one;
      await wait(duration);

      discordTitleHOne.style.transform = translateInTextProperty;
      discordTitleHOne.style.visibility = visible;
      discordTitleHOne.style.opacity = one;

      await wait(duration * 10);

      discordTitleHOne.style.removeProperty(transfromName);
      discordTitleHOne.style.visibility = hidden;
      discordTitleHOne.style.opacity = zero;
      await wait(duration);

      discordBackgroundDiv.style.removeProperty(transfromName);
      discordBackgroundDiv.style.visibility = hidden;
      discordBackgroundDiv.style.opacity = zero;

      await wait(duration * 2);

      tikTokBackgroundDiv.style.removeProperty(transfromName);
      tikTokBackgroundDiv.style.visibility = visible;
      tikTokBackgroundDiv.style.opacity = one;
      await wait(duration);

      tikTokTitleHOne.style.removeProperty(transfromName);
      tikTokTitleHOne.style.visibility = visible;
      tikTokTitleHOne.style.opacity = one;

      await wait(duration * 10);

      tikTokTitleHOne.style.removeProperty(transfromName);
      tikTokTitleHOne.style.visibility = hidden;
      tikTokTitleHOne.style.opacity = zero;
      await wait(duration);

      tikTokBackgroundDiv.style.removeProperty(transfromName);
      tikTokBackgroundDiv.style.visibility = hidden;
      tikTokBackgroundDiv.style.opacity = zero;
      await wait(duration);

      instagramBackgroundDiv.style.removeProperty(transfromName);
      instagramBackgroundDiv.style.visibility = visible;
      instagramBackgroundDiv.style.opacity = one;
      await wait(duration);

      instagramHOne.style.removeProperty(transfromName);
      instagramHOne.style.visibility = visible;
      instagramHOne.style.opacity = one;

      await wait(duration * 10);

      instagramHOne.style.transform = translateOutTextProperty;
      instagramHOne.style.visibility = hidden;
      instagramHOne.style.opacity = zero;
      await wait(duration);

      instagramBackgroundDiv.style.transform = transfromOutImgProperty;
      instagramBackgroundDiv.style.visibility = hidden;
      instagramBackgroundDiv.style.opacity = zero;

      await wait(delay);

      soicalMediaRotatedToken();
    }
    soicalMediaRotatedToken();
  } catch (error) {
    console.error("Haupt-Fehler:", error);
  }
});
