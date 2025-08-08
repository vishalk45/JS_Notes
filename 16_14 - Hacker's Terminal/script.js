 const terminal = document.getElementById('terminal');

    const messages = [
      "Initializing hacking",
      "Reading your files",
      "Password files detected",
      "Sending all files and passwords to server",
      "Cleaning up"
    ];

    let currentIndex = 0;

    function typeMessage(text, callback) {
      let i = 0;
      const line = document.createElement('div');
      line.classList.add('cursor');
      terminal.appendChild(line);

      const interval = setInterval(() => {
        if (i < text.length) {
          line.textContent += text.charAt(i);
          i++;
        } else {
          clearInterval(interval);
          line.classList.remove('cursor');
          line.classList.add('blinking-dots');

          const delay = Math.floor(Math.random() * 6000) + 1000; // 1-7 seconds
          setTimeout(() => {
            line.classList.remove('blinking-dots');
            line.textContent += '...';
            callback();
          }, delay);
        }
      }, 50); // typing speed
    }

    function showNextMessage() {
      if (currentIndex < messages.length) {
        typeMessage(messages[currentIndex], () => {
          currentIndex++;
          showNextMessage();
        });
      } else {
        const done = document.createElement('div');
        done.textContent = "Hacking complete ✔️";
        terminal.appendChild(done);
      }
    }
    

    showNextMessage();