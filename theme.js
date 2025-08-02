// replace ThemeProvider block with this:
<Router>
  <Routes>
    <Route path="/" element={<ShortenerForm />} />
    <Route path="/:code" element={<ShortenedUrl />} />
  </Routes>
</Router>
