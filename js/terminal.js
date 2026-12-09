/* Sagar Nayal — interactive playground terminal */
(function () {
  'use strict';
  const { $, $$, finePointer, reducedMotion, showToast, toggleTheme } = window.SP;
  /* ---------------------------------------------------------
     Interactive terminal
  --------------------------------------------------------- */
  const termInput = $('#terminal-input');
  const termOutput = $('#terminal-output');
  const terminal = $('#terminal');

  function appendLine(text, cls) {
    if (!termOutput) return;
    const p = document.createElement('p');
    p.className = 'term-line' + (cls ? ' ' + cls : '');
    p.textContent = text;
    termOutput.appendChild(p);
    termOutput.scrollTop = termOutput.scrollHeight;
  }
  function appendHTML(html, cls) {
    if (!termOutput) return;
    const p = document.createElement('p');
    p.className = 'term-line' + (cls ? ' ' + cls : '');
    p.innerHTML = html;
    termOutput.appendChild(p);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  const commands = {
    help: () => {
      appendHTML('<span class="term-heading">Available commands</span>');
      [
        ['about', 'quick intro'], ['skills', 'skill groups'], ['experience', 'roles so far'],
        ['education', 'schooling'], ['highlights', 'fun projects'], ['contact', 'ways to reach me'],
        ['theme', 'switch light/dark'], ['whoami', 'who am i?'], ['hire', 'try it'], ['clear', 'wipe the screen']
      ].forEach(([cmd, desc]) => appendHTML(`  <span class="term-accent">${cmd.padEnd(11)}</span> ${desc}`));
    },
    about: () => appendLine('R&D operations + sales professional. Sourcing, import-export data, technical narrow fabrics, with a tech/creative side. Based in Dwarka Mor, India.'),
    skills: () => {
      appendHTML('<span class="term-heading">Commercial & Operations</span>');
      appendLine('  Trade data, lead generation, global sourcing (China/Taiwan/Europe), supplier research, Alibaba/IndiaMart/Global Sources, R&D docs.');
      appendHTML('<span class="term-heading">Tech & Digital</span>');
      appendLine('  Graphic design, AR/VR (Unity, A-Frame), Blender, Tinkercad, Generative AI, MS Office, Photoshop, video editing.');
      appendHTML('<span class="term-heading">People & Delivery</span>');
      appendLine('  Peer learning and mentoring, workshops, project-based learning, curriculum research, cross-functional teamwork.');
    },
    experience: () => {
      [
        'Nov 2023-now  R&D Operations & Sales Executive — Textrades Associates && Texmax Ventures',
        '2021-2023     STEAM Facilitator — STEAMedu Pvt. Ltd.',
        '2018-2020     STEAM Volunteer — Programming Club',
        '2017          IT Admin Support — Trux App Pvt. Ltd.',
        '2016-2017     Assistant Engineer — SHV LED Pvt. Ltd.'
      ].forEach((line) => appendLine('  ' + line));
    },
    education: () => {
      appendLine('  Diploma, Electronics & Communication — Ambedkar DSEU Shakarpur Campus, BTE Delhi (2013-2016)');
      appendLine('  Senior Secondary (Science) — Rajkiya Sarvodaya Bal Vidyalaya, CBSE (2013)');
    },
    highlights: () => {
      appendLine('  - Immersive VR dinosaur experience (HTC Vive)');
      appendLine("  - VR 'Flood Fighter' simulation");
      appendLine('  - Guest speaker, IGDTUW induction 2022-23');
      appendLine('  - Mentored FTC Robotics and Technovation teams');
      appendLine('  - Global Game Jam 2018');
    },
    contact: () => {
      appendHTML('  <span class="term-accent">email</span>    <a href="mailto:sagar.nayal@zohomail.in">sagar.nayal@zohomail.in</a>');
      appendHTML('  <span class="term-accent">textiles</span> <a href="mailto:sales13@texassociates.com">sales13@texassociates.com</a> (technical textiles / narrow fabrics)');
      appendHTML('  <span class="term-accent">linkedin</span> <a href="https://www.linkedin.com/in/sagarnayal/" target="_blank" rel="noopener noreferrer">linkedin.com/in/sagarnayal</a>');
      appendHTML('  <span class="term-accent">location</span> <a href="https://www.google.com/maps/search/?api=1&amp;query=Dwarka+Mor+Delhi+India" target="_blank" rel="noopener noreferrer">Dwarka Mor, India</a>');
    },
    theme: () => { const next = toggleTheme(); appendLine('Theme switched to ' + next + '.'); },
    whoami: () => appendLine('sagar — curious, collaborative, slightly obsessed with sourcing the right thing.'),
    hire: () => appendHTML('<span class="term-accent">Great choice.</span> Grab the CV from the hero section or <a href="mailto:sagar.nayal@zohomail.in?subject=Hello%20Sagar">email me</a> ✉'),
    clear: () => { if (termOutput) termOutput.innerHTML = ''; },
    date: () => appendLine(new Date().toString())
  };

  function runCommand(raw) {
    const input = raw.trim();
    if (!input) return;
    appendHTML('<span class="term-prompt-inline">➜</span>', 'user');
    appendLine(input, 'user');
    const [cmd, ...rest] = input.split(/\s+/);
    const key = cmd.toLowerCase();
    if (commands[key]) commands[key](rest);
    else appendLine("command not found: " + key + " — type 'help' for options.", 'term-error');
  }

  if (termInput && termOutput) {
    terminal.addEventListener('click', (e) => {
      if (!e.target.closest('button')) termInput.focus();
    });
    termInput.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      runCommand(termInput.value);
      termInput.value = '';
    });
    $$('.term-chips button').forEach((chip) => {
      chip.addEventListener('click', () => {
        runCommand(chip.dataset.cmd);
        termInput.focus();
      });
    });
  }

})();
