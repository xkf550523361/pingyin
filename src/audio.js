// src/audio.js

// Function to handle audio recording using Web Speech API

function startRecording() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.onstart = () => {
        console.log('Voice recognition started. Try speaking into the microphone.');
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        console.log('You said: ', transcript);
    };

    recognition.onend = () => {
        console.log('Voice recognition ended.');
    };

    recognition.onerror = (event) => {
        console.error('Error occurred in recognition: ' + event.error);
    };

    recognition.start();
}

// Function to stop recording
function stopRecording() {
    recognition.stop();
}

// Exporting functions for use in other modules
export { startRecording, stopRecording };