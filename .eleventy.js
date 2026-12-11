module.exports = function(eleventyConfig) {
  for (const asset of [
    "css/site.css",
    "js/site.js",
    "fonts/*.woff2",
    "films/*.webp",
    "books/*.webp",
    "logos/hss-comms.svg"
  ]) {
    eleventyConfig.addPassthroughCopy("src/assets/" + asset);
  }
  eleventyConfig.addPassthroughCopy({ "src/googlef23264493ffa8463.html": "googlef23264493ffa8463.html" });
  eleventyConfig.addPassthroughCopy({ "src/sitemap.xml": "sitemap.xml" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  eleventyConfig.setServerOptions({
    port: 8080,
    domDiff: false,
    showAllHosts: true
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts"
    },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk"
  };
};
