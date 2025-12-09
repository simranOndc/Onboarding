import { useEffect, useRef, useState } from "react";
import SubmitBtn from "../submitBtn";
import Loader from "./loader";

const TextToSpeech = ({ children, auto = false, rate = 1 }) => {
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState(null);

  const utteranceRef = useRef(null);
  const fullTextRef = useRef("");

  useEffect(() => {
    // Extract text from children on mount
    fullTextRef.current = extractText(children);

    // Auto play if flag is true
    if (auto && fullTextRef.current) {
      playSpeech();
    }

    // Cleanup on unmount
    return () => {
      stopSpeech();
    };
  }, [children, auto]);

  useEffect(() => {
    const handleVoicesChanged = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      const hindiVoices = availableVoices.filter((v) =>
        v.lang.toLowerCase().startsWith("hi")
      );

      setVoices(hindiVoices); // Keep only Hindi voices

      if (hindiVoices.length > 0) {
        setSelectedVoiceURI(hindiVoices[0].voiceURI);
      }
    };

    handleVoicesChanged();
    window.speechSynthesis.onvoiceschanged = handleVoicesChanged;
  }, []);

  const extractText = (node) => {
    if (typeof node === "string") {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = node;
      return tempDiv.textContent || tempDiv.innerText || "";
    }
    return "";
  };

  const playSpeech = () => {
    if (!fullTextRef.current.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);

    stopSpeech(); // Cancel any existing speech

    const utterance = new SpeechSynthesisUtterance(fullTextRef.current);
    utterance.rate = rate;

    const selectedVoice = voices.find((v) => v.voiceURI === selectedVoiceURI);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.onstart = () => {
      setSpeaking(true);
      setPaused(false);
    };

    utterance.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  };

  const toggleSpeech = () => {
    const synth = window.speechSynthesis;

    if (!speaking) {
      playSpeech();
    } else if (paused) {
      synth.resume();
      setPaused(false);
    } else {
      synth.pause();
      setPaused(true);
    }
  };

  const playLabel = {
    play: "Play Voice Over",
    paused: "Pause Voice Over",
    resume: "Play Voice Over",
  };

  const renderButton = () => {
    let name;

    if (speaking) {
      name = paused ? playLabel.resume : playLabel.paused;
    } else {
      name = playLabel.play;
    }

    return (
      <div className="absolute top-0 left-0 right-0 h-[58px] bottom-0 rounded-[6px] bg-[#58AEEF] flex justify-center items-center">
        {loading ? (
          <Loader size={17} className="mr-[12px]" />
        ) : (
          <>
            {name === playLabel.resume && (
              <img
                src="/img/play.png"
                alt="play-icon"
                className="ml-[-170px]"
              />
            )}
            {name === playLabel.paused && (
              <img
                src="/img/pause.png"
                alt="pause-icon"
                className="ml-[-170px]"
              />
            )}
            <SubmitBtn
              name={name}
              type="button"
              onClickFunc={toggleSpeech}
              submitOnEnter={false}
              className="!absolute top-0 left-0 bottom-0 !border-0 !bg-transparent"
            />
          </>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="min-w-[270px] overflow-y-auto max-h-[58vh]">
        <div
          dangerouslySetInnerHTML={{ __html: children }}
          className="text-speaker-content px-[17px] leading-[24px] mb-[8px] text-[#616161] pb-[65px] md:pb-[60px]"
        ></div>
      </div>
      <div
        className="absolute bottom-[55px] w-full"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          maxWidth: "calc(100% - 34px)",
          left: 0,
          right: 0,
          margin: "0 auto",
        }}
      >
        {renderButton()}
      </div>
    </>
  );
};

export default TextToSpeech;
