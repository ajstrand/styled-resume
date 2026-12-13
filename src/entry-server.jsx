import render from 'preact-render-to-string'

export function serverRender(App) {
  return render(<App />)
}
