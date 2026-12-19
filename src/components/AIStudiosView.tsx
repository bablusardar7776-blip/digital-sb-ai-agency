const handleVoicePreview = () => {
  if (!('speechSynthesis' in window)) {
    alert('Your browser does not support voice preview.');
    return;
  }

  window.speechSynthesis.cancel();
  setIsPreviewPlaying(false);

  const isFemale = voicePreset.startsWith('Female');
  const isMale = voicePreset.startsWith('Male');

  const isNewsPresenter =
    voicePreset.includes('News Presenter') ||
    voiceStyle === 'News Presenter';

  const sampleText =
    prompt.trim() ||
    (language === 'বাংলা'
      ? 'সুপ্রিয় দর্শক, আপনাদের সবাইকে স্বাগতম। আজকের প্রধান সংবাদে আপনাদের স্বাগত জানাচ্ছি।'
      : 'Welcome. This is a professional news presenter voice preview.');

  const cleanText = sampleText
    .replace(/\s+/g, ' ')
    .replace(/([।!?])\s*/g, '$1 ')
    .replace(/,\s*/g, ', ')
    .trim();

  const utterance = new SpeechSynthesisUtterance(cleanText);

  utterance.lang = languageCodes[language] || 'en-US';
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const languagePrefix = utterance.lang.split('-')[0].toLowerCase();

  const matchingVoices = voices.filter((voice) =>
    voice.lang.toLowerCase().startsWith(languagePrefix)
  );

  const femaleNames =
    /female|woman|zira|susan|samantha|victoria|karen|sara|aria/i;

  const maleNames =
    /male|man|david|mark|daniel|james|alex|guy/i;

  const preferredVoice = matchingVoices.find((voice) =>
    isFemale
      ? femaleNames.test(voice.name)
      : isMale
        ? maleNames.test(voice.name)
        : false
  );

  const selectedVoice = preferredVoice || matchingVoices[0];

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  utterance.rate = isNewsPresenter ? 0.88 : 1.0;
  utterance.pitch = isFemale ? 1.05 : isMale ? 0.92 : 1.0;

  utterance.onstart = () => setIsPreviewPlaying(true);

  utterance.onend = () => setIsPreviewPlaying(false);

  utterance.onerror = () => setIsPreviewPlaying(false);

  window.speechSynthesis.speak(utterance);
};

const handleVoicePreview = () => {
    if (!('speechSynthesis' in window)) {
      alert('Your browser does not support voice preview.');
      return;
    }

    window.speechSynthesis.cancel();

    const isFemale = voicePreset.startsWith('Female');
    const isMale = voicePreset.startsWith('Male');

    const isNewsPresenter =
      voicePreset.includes('News Presenter') ||
      voiceStyle === 'News Presenter';

    const sampleText =
      prompt.trim() ||
      (language === 'বাংলা'
        ? 'সুপ্রিয় দর্শক, আপনাদের সবাইকে স্বাগতম। আজকের প্রধান সংবাদে আপনাদের স্বাগত জানাচ্ছি।'
        : 'Welcome. This is a professional news presenter voice preview.');

    const cleanText = sampleText
      .replace(/\s+/g, ' ')
      .replace(/([।!?])\s*/g, '$1 ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);

    utterance.lang = languageCodes[language] || 'en-US';
    utterance.volume = 1;

    const voices = window.speechSynthesis.getVoices();
    const languagePrefix = utterance.lang.split('-')[0];

    const matchingVoices = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith(languagePrefix.toLowerCase())
    );

    const femaleNames =
      /female|woman|zira|susan|samantha|victoria|karen|sara/i;

    const maleNames =
      /male|man|david|mark|daniel|james|alex/i;

    const preferredVoice = matchingVoices.find((voice) =>
      isFemale
        ? femaleNames.test(voice.name)
        : isMale
          ? maleNames.test(voice.name)
          : false
    );

    const selectedVoice = preferredVoice || matchingVoices[0];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    // Professional news presenter delivery
    utterance.rate = isNewsPresenter ? 0.90 : 1.0;
    utterance.pitch = isFemale ? 1.05 : isMale ? 0.92 : 1.0;

    utterance.onstart = () => setIsPreviewPlaying(true);
    utterance.onend = () => setIsPreviewPlaying(false);
    utterance.onerror = () => setIsPreviewPlaying(false);

    window.speechSynthesis.speak(utterance);
  };
