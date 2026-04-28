/**
 * Hero Terminal Animation - LearnCode Portfolio
 * Typing loop with blinking cursor, command/result stream
 */

(function() {
  'use strict';

  const TERMINAL_CONFIG = {
    typingSpeed: 50,        // ms per character
    deleteSpeed: 30,        // ms per character when deleting
    pauseBeforeDelete: 3000, // ms to wait before deleting
    pauseBetweenCommands: 800, // ms between commands
    cursorBlinkSpeed: 530   // ms for cursor blink
  };

  const COMMANDS = [
    {
      command: 'learn-code --start-journey',
      output: [
        { type: 'success', text: '✓ Environment ready' },
        { type: 'info', text: '→ Loading curriculum...' },
        { type: 'success', text: '✓ 11 programming languages available' }
      ]
    },
    {
      command: 'git clone knowledge',
      output: [
        { type: 'info', text: 'Cloning into \'programming-fundamentals\'...' },
        { type: 'success', text: '✓ Received objects: 100% (1337/1337)' },
        { type: 'success', text: '✓ Resolving deltas: 100% (42/42)' }
      ]
    },
    {
      command: 'npm run build-skills',
      output: [
        { type: 'info', text: '> Building skill tree...' },
        { type: 'info', text: '> Compiling HTML, CSS, JavaScript...' },
        { type: 'success', text: '✓ Build completed in 0.42s' }
      ]
    },
    {
      command: 'code --explore-languages',
      output: [
        { type: 'info', text: 'Opening: HTML, CSS, JavaScript' },
        { type: 'info', text: 'Opening: Python, PHP, C/C++' },
        { type: 'info', text: 'Opening: C#, React, Electron, Node.js' },
        { type: 'success', text: '✓ All languages loaded' }
      ]
    },
    {
      command: './start-learning.sh',
      output: [
        { type: 'info', text: 'Initializing learning environment...' },
        { type: 'success', text: '✓ Ready to code!' },
        { type: 'info', text: 'Choose your first language to begin →' }
      ]
    }
  ];

  class TerminalHero {
    constructor(container) {
      this.container = container;
      this.currentCommandIndex = 0;
      this.isTyping = false;
      this.commandElement = null;
      this.outputContainer = null;
      this.cursorElement = null;
      this.abortController = null;
      
      this.init();
    }

    init() {
      this.buildStructure();
      this.startLoop();
    }

    buildStructure() {
      // Terminal header
      const header = document.createElement('div');
      header.className = 'terminal-header';
      header.innerHTML = `
        <div class="terminal-buttons">
          <span class="terminal-btn close"></span>
          <span class="terminal-btn minimize"></span>
          <span class="terminal-btn maximize"></span>
        </div>
        <span class="terminal-title">learncode@portfolio:~</span>
      `;

      // Terminal body
      const body = document.createElement('div');
      body.className = 'terminal-body';

      // Command line with typing area
      const commandLine = document.createElement('div');
      commandLine.className = 'terminal-line';
      commandLine.innerHTML = `
        <span class="terminal-prompt">$</span>
        <span class="terminal-content">
          <span class="typing-text"></span>
          <span class="typing-cursor"></span>
        </span>
      `;
      
      this.commandElement = commandLine.querySelector('.typing-text');
      this.cursorElement = commandLine.querySelector('.typing-cursor');
      
      // Output container
      this.outputContainer = document.createElement('div');
      this.outputContainer.className = 'terminal-history';

      body.appendChild(this.outputContainer);
      body.appendChild(commandLine);

      // Terminal status line
      const status = document.createElement('div');
      status.className = 'terminal-status';
      status.innerHTML = `
        <div class="status-left">
          <span class="status-item">
            <span class="status-indicator"></span>
            bash
          </span>
          <span class="status-item">UTF-8</span>
        </div>
        <div class="status-right">
          <span class="status-item">Ln 1, Col 1</span>
          <span class="status-item">INS</span>
        </div>
      `;

      this.container.appendChild(header);
      this.container.appendChild(body);
      this.container.appendChild(status);
    }

    async startLoop() {
      while (true) {
        // Check if component still exists
        if (!this.container.isConnected) {
          break;
        }

        const commandData = COMMANDS[this.currentCommandIndex];
        
        // Type the command
        await this.typeCommand(commandData.command);
        
        // Pause before showing output
        await this.sleep(TERMINAL_CONFIG.pauseBetweenCommands);
        
        // Show output
        await this.showOutput(commandData.output);
        
        // Pause before deleting
        await this.sleep(TERMINAL_CONFIG.pauseBeforeDelete);
        
        // Clear for next command
        await this.clearTerminal();
        
        // Move to next command
        this.currentCommandIndex = (this.currentCommandIndex + 1) % COMMANDS.length;
      }
    }

    async typeCommand(text) {
      this.isTyping = true;
      this.container.classList.add('typing-state-typing');
      
      for (let i = 0; i < text.length; i++) {
        if (!this.container.isConnected) return;
        
        this.commandElement.textContent += text[i];
        await this.sleep(TERMINAL_CONFIG.typingSpeed + Math.random() * 30);
      }
      
      this.isTyping = false;
      this.container.classList.remove('typing-state-typing');
      this.container.classList.add('typing-state-paused');
    }

    async showOutput(outputs) {
      const outputDiv = document.createElement('div');
      outputDiv.className = 'terminal-output-container';
      
      for (const output of outputs) {
        if (!this.container.isConnected) return;
        
        const line = document.createElement('div');
        line.className = `terminal-output ${output.type} command-stream`;
        line.textContent = output.text;
        outputDiv.appendChild(line);
        
        await this.sleep(TERMINAL_CONFIG.typingSpeed * 2);
      }
      
      // Move current command to history
      const historyItem = document.createElement('div');
      historyItem.className = 'history-item';
      historyItem.innerHTML = `
        <div class="terminal-line">
          <span class="terminal-prompt">$</span>
          <span class="terminal-content">${this.commandElement.textContent}</span>
        </div>
      `;
      
      this.outputContainer.appendChild(historyItem);
      this.outputContainer.appendChild(outputDiv);
      
      // Clear current command
      this.commandElement.textContent = '';
      
      // Scroll to bottom
      this.outputContainer.scrollTop = this.outputContainer.scrollHeight;
    }

    async clearTerminal() {
      this.container.classList.remove('typing-state-paused');
      this.container.classList.add('typing-state-idle');
      
      // Fade out and clear
      this.outputContainer.style.opacity = '0';
      await this.sleep(300);
      
      this.outputContainer.innerHTML = '';
      this.outputContainer.style.opacity = '1';
      this.commandElement.textContent = '';
    }

    sleep(ms) {
      return new Promise(resolve => {
        this.abortController = new AbortController();
        const timeout = setTimeout(resolve, ms);
        
        // Cleanup on abort
        this.abortController.signal.addEventListener('abort', () => {
          clearTimeout(timeout);
          resolve();
        });
      });
    }

    destroy() {
      if (this.abortController) {
        this.abortController.abort();
      }
      this.container.innerHTML = '';
    }
  }

  // Initialize when DOM is ready
  function initTerminal() {
    const container = document.querySelector('[data-hero-terminal]');
    if (container) {
      new TerminalHero(container);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTerminal);
  } else {
    initTerminal();
  }

  // Expose for potential re-initialization
  window.TerminalHero = TerminalHero;
})();
