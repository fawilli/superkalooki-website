/** Wrap CMS/HTML tables so they can scroll horizontally on small screens. */
export function wrapHtmlTables(html: string) {
  return html.replace(/<table(\s[^>]*)?>/gi, '<div class="sk-table-scroll"><table$1>').replace(/<\/table>/gi, '</table></div>')
}
