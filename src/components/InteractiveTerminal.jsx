import { useState, useRef, useEffect } from "react";

import {
  Terminal,
  X,
  Maximize,
  Minimize,
  ChevronRight,
} from "lucide-react";

import projects from "../data/projects";
import experiences from "../data/experience";
import skills from "../data/skills";
import research from "../data/research";

const commands = {
  help: "Display all available commands",
  about: "Learn more about me",
  skills: "Explore my technical skills",
  experience: "View my professional experience",
  projects: "Explore my selected projects",
  research: "View my current research",
  education: "View my academic background",
  contact: "Get my contact information",
  cv: "Download my CV",
  whoami: "Display my professional identity",
  clear: "Clear the terminal",
  exit: "Close the terminal",
};

const hiddenCommands = [
  "hire-me",
  "coffee",
  "sudo",
  "matrix",
  "ls",
  "pwd",
];

const allCommands = [
  ...Object.keys(commands),
  ...hiddenCommands,
];

const welcomeMessage = {
  type: "welcome",
  text: `Welcome to Reza's Developer Terminal.

Software Engineering × Design × Artificial Intelligence

System initialized successfully.
Type 'help' to explore my portfolio.

Tip: Use ↑ and ↓ for command history.
Use Tab to autocomplete commands.`,
};

function InteractiveTerminal() {
  const [isMaximized, setIsMaximized] = useState(false);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState([welcomeMessage]);

  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const outputRef = useRef(null);
  const launcherRef = useRef(null);

  const historyRef = useRef([]);
  const historyIndex = useRef(0);

  const baseUrl = import.meta.env.BASE_URL;

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop =
        outputRef.current.scrollHeight;
    }
  }, [entries]);

  function openTerminal() {
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
      inputRef.current?.focus();
    }
  }

  function closeTerminal() {
    dialogRef.current?.close();
  }

  function getOutput(command) {
    switch (command) {
      case "help":
        return Object.entries(commands)
          .map(
            ([name, description]) =>
              `${name.padEnd(13)} ${description}`
          )
          .join("\n");

      case "about":
        return `Mohammadreza Abedrostami

Master's student in Software Engineering
LUT University, Finland

I combine software development, UI/UX design,
and human–AI interaction research to create
intelligent, human-centred digital solutions.

Currently open to Summer 2027 opportunities.`;

      case "whoami":
        return `Name: Mohammadreza Abedrostami
Username: Reza
Location: Finland
Role: Software Engineering Master's Student

Specializations:
  > Software Engineering
  > UI/UX Design
  > Human–AI Interaction
  > Academic Research`;

      case "skills":
        return skills
          .map(
            (category) =>
              `[${category.title}]\n${category.items.join(" | ")}`
          )
          .join("\n\n");

      case "experience":
        return experiences
          .map(
            (item) =>
              `${item.title}
Company: ${item.company}
Period: ${item.period}
Location: ${item.location}
${item.status ? `Status: ${item.status}\n` : ""}
${item.description}`
          )
          .join("\n\n------------------------------\n\n");

      case "projects":
        return projects
          .map(
            (project, index) =>
              `${index + 1}. ${project.title}
   Category: ${project.category}
   Status: ${project.status}
   ${project.description}`
          )
          .join("\n\n");

      case "research":
        return `PROJECT: ${research.project}

${research.fullName}

Role: ${research.role}
University: ${research.university}
Status: ${research.status}

Research Focus:
${research.description}

Research Interests:
${research.interests.map((item) => `  > ${item}`).join("\n")}

Supervisors:
${research.supervisors.map((item) => `  > ${item.name}`).join("\n")}

Website: ${research.website}`;

      case "education":
        return `MASTER'S DEGREE
Software Engineering
LUT University, Finland

GPA: 4.52 / 5
ECTS: 84 / 120
Expected graduation: 2027

------------------------------

BACHELOR'S DEGREE
Computer Engineering
2019 – 2022`;

      case "contact":
        return `Let's connect!

Email:
abedrostami.m@gmail.com

GitHub:
github.com/alvinabed

LinkedIn:
linkedin.com/in/mohammadreza-abedrostami-7ba619168

Location: Finland
Open to relocation within Finland.`;

      case "hire-me":
        return `[SYSTEM ANALYSIS]

✓ Motivation detected
✓ Analytical thinking loaded
✓ Problem-solving mindset activated
✓ Design capabilities initialized
✓ Research curiosity activated
✓ Ready for new challenges

STATUS: AVAILABLE FOR SUMMER 2027

Let's build something meaningful together.`;

      case "coffee":
        return `    ( (
     ) )
  ........
  |      |]
  \\______/

Virtual coffee prepared successfully.

Let's discuss technology, design and AI!`;

      case "sudo":
        return `Permission denied.

Nice try, developer.
This is a portfolio, not a Linux server.`;

      case "matrix":
        return `01001000 01000101 01001100 01001100 01001111

Wake up, developer...

The Matrix has you.

Follow the curiosity.`;

      case "ls":
        return `about/
skills/
experience/
projects/
research/
education/
contact/
CV.pdf`;

      case "pwd":
        return "/home/reza/portfolio";

      default:
        return `Command not found: ${command}

Type 'help' to see available commands.`;
    }
  }

  function executeCommand(rawCommand) {
    const command = rawCommand.trim().toLowerCase();

    if (!command) return;

    historyRef.current.push(command);
    historyIndex.current = historyRef.current.length;

    setInput("");

    if (command === "clear") {
      setEntries([]);
      inputRef.current?.focus();
      return;
    }

    if (command === "exit") {
      closeTerminal();
      return;
    }

    if (command === "cv") {
      setEntries((previous) => [
        ...previous,
        { type: "command", text: command },
        {
          type: "download",
          text: "CV ready. Click below to download.",
        },
      ]);
    } else {
      setEntries((previous) => [
        ...previous,
        {
          type: "command",
          text: command,
        },
        {
          type: allCommands.includes(command)
            ? "output"
            : "error",
          text: getOutput(command),
        },
      ]);
    }

    inputRef.current?.focus();
  }

  function handleSubmit(event) {
    event.preventDefault();
    executeCommand(input);
  }

  function handleKeyDown(event) {
    const history = historyRef.current;

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (historyIndex.current > 0) {
        historyIndex.current -= 1;
        setInput(history[historyIndex.current]);
      }
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex.current < history.length - 1) {
        historyIndex.current += 1;
        setInput(history[historyIndex.current]);
      } else {
        historyIndex.current = history.length;
        setInput("");
      }
    }

    if (event.key === "Tab") {
      const prefix = input.trim().toLowerCase();

      if (!prefix) return;

      const matches = allCommands.filter((command) =>
        command.startsWith(prefix)
      );

      if (matches.length === 1 && matches[0] !== prefix) {
        event.preventDefault();
        setInput(matches[0]);
      }
    }
  }

  return (
    <>
      {/* Floating Terminal Button */}

      <button
        ref={launcherRef}
        type="button"
        onClick={openTerminal}
        className="terminal-launcher"
        aria-haspopup="dialog"
      >
        <Terminal size={20} />

        <span>Terminal</span>

        <span className="terminal-online-dot" />
      </button>

      {/* Terminal Window */}

      <dialog
        ref={dialogRef}
        aria-labelledby="terminal-title"
        onClose={() => launcherRef.current?.focus()}
        className={`developer-terminal ${
          isMaximized ? "terminal-maximized" : ""
        }`}
      >
        {/* Window Header */}

        <div className="terminal-header">

          <div
            className="terminal-window-dots"
            aria-hidden="true"
          >
            <span className="terminal-dot red" />
            <span className="terminal-dot yellow" />
            <span className="terminal-dot green" />
          </div>

          <div
            id="terminal-title"
            className="terminal-title"
          >
            <Terminal size={16} />
            reza@portfolio:~
          </div>

          <div className="terminal-window-actions">

            <button
              type="button"
              onClick={() =>
                setIsMaximized((previous) => !previous)
              }
              aria-label={
                isMaximized
                  ? "Restore terminal size"
                  : "Maximize terminal"
              }
            >
              {isMaximized
                ? <Minimize size={17} />
                : <Maximize size={17} />}
            </button>

            <button
              type="button"
              onClick={closeTerminal}
              aria-label="Close terminal"
            >
              <X size={21} />
            </button>

          </div>

        </div>

        {/* Terminal Status */}

        <div className="terminal-status-bar">

          <span>
            <span className="terminal-online-dot" />
            SYSTEM ONLINE
          </span>

          <span>Portfolio Shell v1.0</span>

        </div>

        {/* Terminal Output */}

        <div
          ref={outputRef}
          className="terminal-output"
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          tabIndex={0}
          aria-label="Terminal output"
        >

          {entries.map((entry, index) => (

            <div
              key={index}
              className={`terminal-entry terminal-${entry.type}`}
            >

              {entry.type === "command" ? (

                <div className="terminal-command-line">

                  <span className="terminal-prompt">
                    reza@portfolio:~$
                  </span>

                  <span>{entry.text}</span>

                </div>

              ) : (

                <pre>{entry.text}</pre>

              )}

              {entry.type === "download" && (

                <a
                  href={`${baseUrl}CV.pdf`}
                  download
                  className="terminal-download"
                >
                  ↓ Download CV.pdf
                </a>

              )}

            </div>

          ))}

        </div>

        {/* Command Input */}

        <form
          onSubmit={handleSubmit}
          className="terminal-input-area"
        >

          <ChevronRight
            size={18}
            className="terminal-input-icon"
          />

          <label
            htmlFor="terminal-command"
            className="terminal-prompt"
          >
            reza@portfolio:~$
          </label>

          <input
            ref={inputRef}
            id="terminal-command"
            type="text"
            value={input}
            onChange={(event) =>
              setInput(event.target.value)
            }
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Type a command..."
            aria-label="Enter terminal command"
          />

          <button
            type="submit"
            className="terminal-run-button"
          >
            Run ↵
          </button>

        </form>

        {/* Quick Commands */}

        <div className="terminal-quick-commands">

          {[
            "help",
            "about",
            "skills",
            "projects",
            "research",
            "contact",
            "clear",
          ].map((command) => (

            <button
              key={command}
              type="button"
              onClick={() => executeCommand(command)}
            >
              {command}
            </button>

          ))}

        </div>

        {/* Terminal Footer */}

        <div className="terminal-footer">

          <span>↑ ↓ History · Tab Autocomplete</span>

          <span>ESC to close</span>

        </div>

      </dialog>
    </>
  );
}

export default InteractiveTerminal;