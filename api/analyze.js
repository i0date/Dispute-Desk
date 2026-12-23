// Switched off 22 Dec 2026: this passed any request from anyone straight to the AI provider on our key.
// Covalence (onecovalence.com) has the maintained version, with fixed prompts and daily limits.
module.exports = function handler(req, res) {
  res.status(410).json({ error: { type: 'gone', message: 'The AI in this demo has been switched off. The current version is at onecovalence.com.' } })
}
