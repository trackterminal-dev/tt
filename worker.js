export default {
  async fetch(request) {
    const url = new URL(request.url)

    if (url.pathname === "/go/a") {
      return Response.redirect("https://freshbooks.com", 302)
    }

    if (url.pathname === "/go/b") {
      return Response.redirect("https://quickbooks.intuit.com", 302)
    }

    if (url.pathname === "/go/c") {
      return Response.redirect("https://waveapps.com", 302)
    }

    return new Response("Not found", { status: 404 })
  }
}
