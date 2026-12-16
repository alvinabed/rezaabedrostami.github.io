import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

import {
  PenTool,
  ShoppingBag,
  Store,
  Smartphone,
  ExternalLink,
  ArrowRight,
  Maximize,
  Minimize,
  X,
} from "lucide-react";


function FigmaShowcase({ prototypes, projectTitle }) {
  const [activePrototype, setActivePrototype] =
    useState(null);

  const [isMaximized, setIsMaximized] =
    useState(false);

  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

function openPrototype(prototype, event) {
  triggerRef.current = event.currentTarget;

  setActivePrototype(prototype);
  setIsMaximized(false);
}

useEffect(() => {
  if (
    activePrototype &&
    dialogRef.current &&
    !dialogRef.current.open
  ) {
    dialogRef.current.showModal();
  }
}, [activePrototype]);

  function closePrototype() {
    dialogRef.current?.close();
  }

  function handleClose() {
    setActivePrototype(null);
    setIsMaximized(false);

    triggerRef.current?.focus();
  }

  return (
    <>
      {/* Prototype buttons inside the card */}

      <div className="figma-showcase">

        <div className="figma-showcase-heading">

          <PenTool size={16} />

          <span>EXPLORE THE DESIGN</span>

        </div>

        <div className="figma-showcase-buttons">

          {prototypes.map((prototype) => {
            const Icon =
             prototype.id === "buyer"
              ? ShoppingBag
              : prototype.id === "feature-phone"
              ? Smartphone
                : Store;

            return (
              <button
                key={prototype.id}
                type="button"
                className="figma-prototype-button"
                aria-haspopup="dialog"
                onClick={(event) =>
                  openPrototype(prototype, event)
                }
              >

                <div className="figma-prototype-icon">
                  <Icon size={20} />
                </div>

                <div className="figma-prototype-info">

                  <strong>{prototype.title}</strong>

                  <span>{prototype.description}</span>

                </div>

                <ArrowRight
                  size={17}
                  className="figma-prototype-arrow"
                />

              </button>
            );
          })}

        </div>

      </div>

      {/* Prototype viewer outside the project card */}

      {createPortal(
        <dialog
          ref={dialogRef}
          onClose={handleClose}
          aria-label="Interactive Figma prototype"
          className={`figma-dialog ${
            isMaximized ? "figma-maximized" : ""
          }`}
        >

          {activePrototype && (
            <>
              {/* Dialog header */}

              <div className="figma-dialog-header">

                <div className="figma-dialog-title">

                  <div className="figma-dialog-logo">
                    <PenTool size={23} />
                  </div>

                  <div>

                    <h2>{projectTitle}</h2>

                    <p>{activePrototype.title}</p>

                  </div>

                </div>

                <div className="figma-dialog-actions">

                  <button
                    type="button"
                    onClick={() =>
                      setIsMaximized((previous) =>
                        !previous
                      )
                    }
                    aria-label={
                      isMaximized
                        ? "Restore window"
                        : "Maximize window"
                    }
                  >
                    {isMaximized
                      ? <Minimize size={20} />
                      : <Maximize size={20} />}
                  </button>

                  <button
                    type="button"
                    onClick={closePrototype}
                    aria-label="Close prototype"
                  >
                    <X size={24} />
                  </button>

                </div>

              </div>

              {/* Interactive prototype */}

              <div className="figma-dialog-content">

                <iframe
                  key={activePrototype.id}
                  src={activePrototype.embed}
                  title={`${projectTitle} - ${activePrototype.title}`}
                  allowFullScreen
                  loading="eager"
                  className="figma-prototype-frame"
                />

              </div>

              {/* Dialog footer */}

              <div className="figma-dialog-footer">

                <div className="figma-live-status">

                  <span className="figma-live-dot" />

                  <span>INTERACTIVE PROTOTYPE</span>

                </div>

                <a
                  href={activePrototype.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="figma-external-link"
                >

                  Open in Figma

                  <ExternalLink size={16} />

                </a>

              </div>

            </>
          )}

        </dialog>,

        document.body
      )}

    </>
  );
}

export default FigmaShowcase;