// Calculate the estimated reading time using 200 words per minute.
const blogContent = document.getElementById("blog-content");
const readingTimeElement = document.getElementById("reading-time");

if (blogContent && readingTimeElement) {
  const wordCount = blogContent.innerText.trim().split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  readingTimeElement.innerHTML = `${readingTime} min lezen`;
}
