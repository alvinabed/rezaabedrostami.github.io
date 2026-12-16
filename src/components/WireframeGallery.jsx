import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

import {
  LayoutDashboard,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize,
  Minimize,
  X,
} from "lucide-react";

import "../styles/wireframe-gallery.css";

function WireframeGallery({ wireframes = [], projectTitle }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isMaximized, setIsMaximized] = useState(false);

  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  // Automatically detect all sections

  const sections = [
    ...new Set(
      wireframes.map((item) => item.section || "General")
    ),
  ];

  const activeSection = selectedSection || sections[0];

  // Display images belonging to the selected section

  const filteredImages = wireframes.filter(
    (item) => (item.section || "General") === activeSection
  );

  const total = filteredImages.length;
  const currentImage = filteredImages[currentIndex];

  useEffect(() => {
    if (
      isOpen &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {
      dialogRef.current.showModal();
    }
  }, [isOpen]);

  function openGallery() {
    setSelectedSection(sections[0]);
    setCurrentIndex(0);
    setZoom(1);
    setIsMaximized(false);
    setIsOpen(true);
  }

  function closeGallery() {
    dialogRef.current?.close();
  }

  function handleClose() {
    setIsOpen(false);
    setZoom(1);
    triggerRef.current?.focus();
  }

  function nextImage() {
    if (!total) return;

    setCurrentIndex((previous) => (previous + 1) % total);
    setZoom(1);
  }

  function previousImage() {
    if (!total) return;

    setCurrentIndex(
      (previous) => (previous - 1 + total) % total
    );

    setZoom(1);
  }

  function changeSection(event) {
    setSelectedSection(event.target.value);
    setCurrentIndex(0);
    setZoom(1);
  }

  function selectImage(index) {
    setCurrentIndex(index);
    setZoom(1);
  }

  function handleKeyDown(event) {
    if (
      zoom > 1 ||
      event.target.closest("select, input, textarea")
    ) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextImage();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousImage();
    }
  }

  if (!wireframes.length) return null;

  return (
    <>
      {/* Admin Gallery Button */}

      <button
        ref={triggerRef}
        type="button"
        className="figma-prototype-button admin-gallery-button"
        aria-haspopup="dialog"
        onClick={openGallery}
      >
        <div className="figma-prototype-icon">
          <LayoutDashboard size={20} />
        </div>

        <div className="figma-prototype-info">
          <strong>Admin Wireframes</strong>

          <span>
            {sections.length} sections · {wireframes.length} designs
          </span>
        </div>

        <ArrowRight
          size={17}
          className="figma-prototype-arrow"
        />
      </button>

      {/* Gallery Window */}

      {createPortal(
        <dialog
          ref={dialogRef}
          onClose={handleClose}
          onKeyDown={handleKeyDown}
          aria-label="Admin wireframes gallery"
          className={`figma-dialog wireframe-dialog ${
            isMaximized ? "figma-maximized" : ""
          }`}
        >
          {isOpen && currentImage && (
            <>
              {/* Header */}

              <div className="figma-dialog-header">
                <div className="figma-dialog-title">
                  <div className="figma-dialog-logo">
                    <LayoutDashboard size={23} />
                  </div>

                  <div>
                    <h2>{projectTitle}</h2>
                    <p>Admin Wireframes Gallery</p>
                  </div>
                </div>

                <div className="figma-dialog-actions">
                  <button
                    type="button"
                    onClick={() =>
                      setIsMaximized((previous) => !previous)
                    }
                    aria-label={
                      isMaximized
                        ? "Restore window"
                        : "Maximize gallery"
                    }
                  >
                    {isMaximized ? (
                      <Minimize size={20} />
                    ) : (
                      <Maximize size={20} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={closeGallery}
                    aria-label="Close gallery"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* Gallery Toolbar */}

              <div className="wireframe-toolbar">

                {/* Section Selector */}

                <select
                  className="wireframe-section-select"
                  value={activeSection}
                  onChange={changeSection}
                  aria-label="Select admin section"
                >
                  {sections.map((section) => (
                    <option key={section} value={section}>
                      {section}
                    </option>
                  ))}
                </select>

                {/* Current Image Title */}

                <div className="wireframe-current-title">
                  {currentImage.title}
                </div>

                {/* Zoom Controls */}

                <div className="wireframe-zoom-controls">
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((previous) =>
                        Math.max(1, previous - 0.25)
                      )
                    }
                    disabled={zoom === 1}
                    aria-label="Zoom out"
                  >
                    <ZoomOut size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                  >
                    {Math.round(zoom * 100)}%
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setZoom((previous) =>
                        Math.min(3, previous + 0.25)
                      )
                    }
                    disabled={zoom === 3}
                    aria-label="Zoom in"
                  >
                    <ZoomIn size={18} />
                  </button>
                </div>
              </div>

              {/* Main Image Viewer */}

              <div className="wireframe-viewer">

                <button
                  type="button"
                  className="wireframe-navigation"
                  onClick={previousImage}
                  disabled={total < 2}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={25} />
                </button>

                <div
                  key={currentImage.image}
                  className="wireframe-viewport"
                  tabIndex={0}
                  aria-label="Wireframe image viewer"
                >
                  <div
                    className="wireframe-image-stage"
                    style={{
                      width: `${zoom * 100}%`,
                      height: `${zoom * 100}%`,
                    }}
                  >
                    <img
                      src={currentImage.image}
                      alt={currentImage.title}
                      draggable={false}
                      className="wireframe-main-image"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="wireframe-navigation"
                  onClick={nextImage}
                  disabled={total < 2}
                  aria-label="Next image"
                >
                  <ChevronRight size={25} />
                </button>

              </div>

              {/* Thumbnails */}

              <div className="wireframe-thumbnails">
                {filteredImages.map((wireframe, index) => (
                  <button
                    key={wireframe.image}
                    type="button"
                    onClick={() => selectImage(index)}
                    aria-label={`View ${wireframe.title}`}
                    aria-pressed={index === currentIndex}
                    className={`wireframe-thumbnail ${
                      index === currentIndex ? "active" : ""
                    }`}
                  >
                    <img
                      src={wireframe.image}
                      alt=""
                      loading="lazy"
                    />

                    <span>{index + 1}</span>
                  </button>
                ))}
              </div>

              {/* Footer */}

              <div className="figma-dialog-footer">
                <div className="figma-live-status">
                  <span className="figma-live-dot" />
                  ADMIN INTERFACE DESIGN
                </div>

                <span
                  className="wireframe-counter"
                  aria-live="polite"
                >
                  {currentIndex + 1} / {total}
                </span>

                <span className="wireframe-keyboard-tip">
                  ← → Navigate · ESC Close
                </span>
              </div>
            </>
          )}
        </dialog>,

        document.body
      )}
    </>
  );
}

export default WireframeGallery;