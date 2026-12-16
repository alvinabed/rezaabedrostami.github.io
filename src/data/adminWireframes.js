const images = import.meta.glob(
  "../assets/talkietrail/admin/**/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const adminWireframes = Object.entries(images)
  .sort(([a], [b]) =>
    a.localeCompare(b, "en", { numeric: true })
  )
  .map(([path, url]) => {
    const parts = path.split("/admin/")[1].split("/");

    const fileName = parts[parts.length - 1];

    const section = parts.length > 1
      ? parts[0].replace(/^\d+[-_ ]*/, "")
      : "General";

    return {
      title: fileName
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]/g, " "),

      section: section,

      image: url,
    };
  });

export default adminWireframes;