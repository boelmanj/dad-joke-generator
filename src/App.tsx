import { useState, useEffect } from 'react';

function App() {

  const [joke, setJoke] = useState('');

  const jokeOptions = {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'User-Agent': 'dad-joke-generator (https://github.com/boelmanj/dad-joke-generator)'
    }
  };

  function getJoke() {
    fetch('https://icanhazdadjoke.com/', jokeOptions)
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setJoke(data.joke);
      })
      .catch(error => console.error('Error:', error));
  };

  useEffect(() => {
    getJoke();
  }, []);


  const [clipboardButtonText, setClipboardButtonText] = useState('Copy to Clipboard');

  function copyToClipboard() {
    navigator.clipboard.writeText(joke);
    setClipboardButtonText('Copied!');
    setTimeout(() => {
      setClipboardButtonText('Copy to Clipboard');
    }, 2000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-950 dark:to-gray-800 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-white dark:bg-slate-800 rounded-lg shadow-xl ring-2 ring-blue-500 p-8">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white text-center mb-4">
          Dad Joke Generator
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-10">
          Click the button below to get a random dad joke.
        </p>
        <div className="mb-4 p-4 bg-blue-50 dark:bg-slate-700 rounded-lg">
          <p className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
            {joke}
          </p>
        </div>
        <button 
          onClick={getJoke}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-colors font-semibold"
        >
          Get a Dad Joke
        </button>
        <button 
          onClick={copyToClipboard}
          className="ml-4 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400/60 active:scale-95 transition-colors font-semibold"
        >
          {clipboardButtonText}
        </button>
        <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-20">
          Powered by the <a href="https://icanhazdadjoke.com/" className="text-blue-500 hover:underline">I Can Haz Dad Joke</a> API
        </p>
      </div>
    </div>
  );
}

export default App

