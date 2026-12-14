# @sigrea/react

## v0.8.0

[compare changes](https://github.com/sigrea/react/compare/v0.7.4...v0.8.0)

Ship a single ESM build with the React client directive. Requires Node.js 26 or later and Sigrea core 0.8. ([#50](https://github.com/sigrea/react/pull/50))

For TypeScript projects using CommonJS, use `module: NodeNext` with TypeScript 5.8 or later.

## v0.7.4

[compare changes](https://github.com/sigrea/react/compare/v0.7.3...v0.7.4)

Dispose the molecule if a mount callback throws. If disposal also throws, report both errors. ([#45](https://github.com/sigrea/react/pull/45))

## v0.7.3

[compare changes](https://github.com/sigrea/react/compare/v0.7.2...v0.7.3)

### 🩹 Fixes

- Dispose molecules when unmount cleanup throws ([#36](https://github.com/sigrea/react/pull/36)).

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))

## v0.7.2

[compare changes](https://github.com/sigrea/react/compare/v0.7.1...v0.7.2)

### 🩹 Fixes

- Resolve CommonJS types when requiring `@sigrea/react` from TypeScript with `module: node16`.

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))

## v0.7.1

[compare changes](https://github.com/sigrea/react/compare/v0.7.0...v0.7.1)

### 📖 Documentation

- Clarify event-driven action examples ([#25](https://github.com/sigrea/react/pull/25))
- Improve React adapter package docs ([#26](https://github.com/sigrea/react/pull/26))
- Link use references in React README ([#27](https://github.com/sigrea/react/pull/27))

### 🏡 Chore

- Harden React adapter contract and release checks ([#22](https://github.com/sigrea/react/pull/22))
- Refresh browser compatibility data ([#23](https://github.com/sigrea/react/pull/23))
- Verify core 0.7.1 dependency ([#24](https://github.com/sigrea/react/pull/24))

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))

## v0.7.0

[compare changes](https://github.com/sigrea/react/compare/v0.6.1...v0.7.0)

### 🚀 Enhancements

- Support React live molecule props ([#21](https://github.com/sigrea/react/pull/21))

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))

## v0.6.1

[compare changes](https://github.com/sigrea/react/compare/v0.6.0...v0.6.1)

### 🏡 Chore

- Add React package support files ([#20](https://github.com/sigrea/react/pull/20))

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))

## v0.6.0

[compare changes](https://github.com/sigrea/react/compare/v0.5.0...v0.6.0)

### 🩹 Fixes

- Auto-format package.json after changelogen in release tasks ([2938f2c](https://github.com/sigrea/react/commit/2938f2c))
- Tighten React adapter signal and SSR contracts ([#17](https://github.com/sigrea/react/pull/17))

### 🏡 Chore

- Fix package.json formatting ([1607025](https://github.com/sigrea/react/commit/1607025))
- Require core 0.6 and Node 24 for React ([#19](https://github.com/sigrea/react/pull/19))

### ✅ Tests

- Cover Suspense retries in React streaming SSR ([#18](https://github.com/sigrea/react/pull/18))

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))
- Aose-yuu <aose.developer@gmail.com>

## v0.5.0

[compare changes](https://github.com/sigrea/react/compare/v0.4.0...v0.5.0)

### 🚀 Enhancements

- Integrate @sigrea/core v0.5.0 mount lifecycle ([#16](https://github.com/sigrea/react/pull/16))

### 🏡 Chore

- Add release_major task to mise.toml ([b319aaa](https://github.com/sigrea/react/commit/b319aaa))

### ❤️ Contributors

- Aose-yuu <aose.developer@gmail.com>
- Aose ([@aose-yuu](https://github.com/aose-yuu))

## v0.4.0

[compare changes](https://github.com/sigrea/react/compare/v0.3.1...v0.4.0)

### 🩹 Fixes

- Correct useMolecule spelling in React adapter ([744e506](https://github.com/sigrea/react/commit/744e506))
- Correct useMolecule spelling in React adapter ([#15](https://github.com/sigrea/react/pull/15))

### 🎨 Styles

- Format package.json ([1bafcd2](https://github.com/sigrea/react/commit/1bafcd2))

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))
- Aose-yuu <aose.developer@gmail.com>

## v0.3.1

[compare changes](https://github.com/sigrea/react/compare/v0.3.0...v0.3.1)

### 📖 Documentation

- Enhance documentation and project setup ([#13](https://github.com/sigrea/react/pull/13))

### 🏡 Chore

- Add mise tasks ([#12](https://github.com/sigrea/react/pull/12))
- Bump core peer dependency to 0.4.3 ([088395d](https://github.com/sigrea/react/commit/088395d))
- Bump core to 0.4.3 ([#14](https://github.com/sigrea/react/pull/14))

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))
- Aose-yuu <aose.developer@gmail.com>

## v0.3.0

[compare changes](https://github.com/sigrea/react/compare/v0.2.1...v0.3.0)

### 🚀 Enhancements

- ⚠️  Migrate adapter to Molecule API ([#11](https://github.com/sigrea/react/pull/11))

### 🤖 CI

- Migrate to OIDC trusted publishing ([#10](https://github.com/sigrea/react/pull/10))
- Fix publish workflow to use OIDC ([1440c4c](https://github.com/sigrea/react/commit/1440c4c))

#### ⚠️ Breaking Changes

- ⚠️  Migrate adapter to Molecule API ([#11](https://github.com/sigrea/react/pull/11))

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))
- Aose-yuu <aose.developer@gmail.com>

## v0.2.1

[compare changes](https://github.com/sigrea/react/compare/v0.2.0...v0.2.1)

### 🎨 Styles

- Inline package manifest arrays ([0048edd](https://github.com/sigrea/react/commit/0048edd))

### ❤️ Contributors

- Aose-yuu <aose.developer@gmail.com>

## v0.2.0

[compare changes](https://github.com/sigrea/react/compare/v0.1.0...v0.2.0)

### 🩹 Fixes

- Dispose molecule instances synchronously ([1f202e9](https://github.com/sigrea/react/commit/1f202e9))
- Defer molecule disposal until post-rerender ([49cacc7](https://github.com/sigrea/react/commit/49cacc7))
- Defer useMolecule disposal until rerender completes ([#6](https://github.com/sigrea/react/pull/6))

### 📖 Documentation

- Rewrite README with API reference and testing guidance ([2abc41e](https://github.com/sigrea/react/commit/2abc41e))
- Rewrite README with API reference and testing guidance ([#7](https://github.com/sigrea/react/pull/7))

### 🏡 Chore

- Add release automation workflows ([#4](https://github.com/sigrea/react/pull/4))
- Update sigrea/core v0.3.1 ([85f5867](https://github.com/sigrea/react/commit/85f5867))
- Update sigrea/core v0.3.1 ([#5](https://github.com/sigrea/react/pull/5))
- Switch to changelogen release flow ([a47e545](https://github.com/sigrea/react/commit/a47e545))
- Switch to changelogen release flow ([#8](https://github.com/sigrea/react/pull/8))
- Add semantic PR check and concise template ([8941142](https://github.com/sigrea/react/commit/8941142))
- Add semantic PR check and concise template ([#9](https://github.com/sigrea/react/pull/9))

### ✅ Tests

- Cover useMolecule rerender and strict mode replay ([5aa1c34](https://github.com/sigrea/react/commit/5aa1c34))

### 🎨 Styles

- Format strict-mode useMolecule test ([ec918fb](https://github.com/sigrea/react/commit/ec918fb))

### ❤️ Contributors

- Aose ([@aose-yuu](https://github.com/aose-yuu))
- Aose-yuu <aose.developer@gmail.com>

## 0.1.0

### Minor Changes

- e7fa75e: Introduce the initial React adapter hooks for Sigrea molecules and signals, including playground scaffolding for manual verification.
