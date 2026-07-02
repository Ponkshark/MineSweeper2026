import { useCallback, useEffect, useState } from "react";

const SOUNDS_LIST = {
    REVEAL_EMPTY: 'reveal_empty.wav',
    REVEAL_NUMBER: 'reveal_number.wav',
    FLAG_PLACE: 'flag_place.wav',
    FLAG_REMOVE: 'flag_remove.wav',
    GAME_WIN: 'game_win.wav',
    GAME_OVER: 'game_over.wav',
};

type TSoundName = keyof typeof SOUNDS_LIST;
type TSoundsList = Record<TSoundName, HTMLAudioElement>;

const useSFX = () => {
    const [soundsList, setSoundsList] = useState<TSoundsList | null>(null);

    useEffect(() => {
        if (!soundsList) {
            const list = {} as TSoundsList;

            let sound: TSoundName;
            for (sound in SOUNDS_LIST) {
                list [sound] = new Audio(import.meta.env.BASE_URL +'sfx/' + SOUNDS_LIST[sound]);
                list [sound].load();
            }

            setSoundsList(list);
        }
    }, []);

    const playSoundEffect = useCallback((sfxName: TSoundName) => {
            try {
                const audio = soundsList?.[sfxName];
                if (audio) {
                    audio.pause();
                    audio.currentTime = 0;
                    audio.volume = 0.5;
                    audio.play();
                }
            }
            catch (error) {
                console.warn('Unable to play sound:', error);
            }
        }, [soundsList]
    );

    return { playSoundEffect };
};

export default useSFX;