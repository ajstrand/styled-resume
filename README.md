# Styled Resume

> styled resume made with made with web technologies

[![NPM](https://img.shields.io/npm/v/resume-test.svg)](https://www.npmjs.com/package/resume-test) [![JavaScript Style Guide](https://img.shields.io/badge/code_style-standard-brightgreen.svg)](https://standardjs.com)

## Install

```bash
npm install --save styled-resume
```

## Usage

//TODO: this section needs updating at some point when project is ready

```jsx
import React, { Component } from 'react'

import StyledResume from 'styled-resume'
import 'styled-resume/dist/index.css'

class Example extends Component {
  render() {
    return <StyledResume/>
  }
}
```

## Static generation

Run `npm run generate` to build and prerender the static site in `dist/static`.
After the initial build, `npm run prerender` can be repeated to update its HTML.
If the existing HTML predates prerender markers, run `npm run generate` again.

## Styling

Shared component colors, typography, and spacing are defined in
`src/styles/tokens.css`. Primitive tokens hold values; semantic tokens alias
them by design role and are used by component styles. Override semantic tokens
on `:root` to customize a role. Component pixel values use `rem` (16px = 1rem),
so they scale with the root font size. The `--space-1` through `--space-9`
tokens follow the Radix UI spacing scale, in `rem`.

## Acknowledgments

The original design for this resume template comes from and is copyright of [isabelacmor](https://github.com/isabelacmor)

## License

MIT © [ajstrand](https://github.com/ajstrand)
