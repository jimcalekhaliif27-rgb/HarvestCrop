# CropCare - GitHub Copilot Instructions

## Project Overview

**CropCare** is an AI-powered Progressive Web Application (PWA) designed to help Ethiopian farmers diagnose crop diseases through image analysis. The application is built to work **fully offline** once installed, making it accessible in areas with limited or no internet connectivity.

### Core Technologies
- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Framework**: shadcn/ui with Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **AI/ML**: Hugging Face Transformers (@huggingface/transformers)
- **Local Storage**: Dexie (IndexedDB wrapper)
- **PWA**: vite-plugin-pwa with Workbox
- **Routing**: React Router v6
- **Forms**: React Hook Form with Zod validation

### Key Features
1. **Offline-First Architecture**: Must work completely offline after initial installation
2. **Multilingual Support**: English, Amharic (አማርኛ), and Oromo (Afaan Oromoo)
3. **AI-Powered Diagnosis**: On-device crop disease detection using ML models
4. **PWA Capabilities**: Installable, standalone, with service worker caching
5. **Camera Integration**: Direct photo capture and image upload
6. **Diagnosis History**: Local storage of past diagnoses

## Development Guidelines

### 1. Offline-First Principles

**CRITICAL**: All features MUST work offline. When adding or modifying code:

- ✅ **DO**: Use IndexedDB (via Dexie) for all persistent data storage
- ✅ **DO**: Cache all static assets, images, and ML models using service workers
- ✅ **DO**: Implement proper fallbacks when network is unavailable
- ✅ **DO**: Use local AI models that run in the browser (@huggingface/transformers)
- ✅ **DO**: Test offline functionality before committing
- ❌ **DON'T**: Add features that require internet connectivity
- ❌ **DON'T**: Use external APIs without offline fallbacks
- ❌ **DON'T**: Rely on CDNs for critical functionality

### 2. Performance & Bundle Size

This app serves users with limited data and older devices:

- **Keep bundle sizes minimal**: Lazy load heavy components and models
- **Optimize images**: Use appropriate formats and sizes
- **Code splitting**: Use React.lazy() and dynamic imports
- **Service worker caching**: Configure aggressive caching for static assets
- **ML Model optimization**: Use quantized models when possible

### 3. Accessibility & Localization

**Multilingual Support**:
- All UI text MUST use the `useLanguage()` hook and translation system
- Translation keys are in `src/lib/i18n/translations.ts`
- Support Ethiopic script rendering with appropriate font classes (`font-ethiopic`)
- Test UI with all three languages (English, Amharic, Oromo)

**Accessibility**:
- Follow WCAG 2.1 AA standards
- Use semantic HTML and ARIA attributes
- Ensure keyboard navigation works properly
- Test with screen readers when possible

### 4. Code Style & Patterns

**TypeScript**:
- Use strict TypeScript - no `any` types
- Define proper interfaces and types
- Use type inference where appropriate

**React Patterns**:
- Use functional components with hooks
- Custom hooks should be in `src/hooks/`
- Context providers in `src/contexts/`
- Follow React best practices for performance (useMemo, useCallback where needed)

**File Structure**:
```
src/
├── components/     # Reusable UI components
│   └── ui/        # shadcn/ui components
├── contexts/      # React contexts (Language, etc.)
├── hooks/         # Custom React hooks
├── lib/           # Utilities, helpers, i18n
├── pages/         # Route pages
└── App.tsx        # Main app component
```

**Naming Conventions**:
- Components: PascalCase (e.g., `DiagnoseCard.tsx`)
- Hooks: camelCase with "use" prefix (e.g., `useImageCapture.ts`)
- Utilities: camelCase (e.g., `formatDate.ts`)
- Constants: UPPER_SNAKE_CASE

### 5. PWA Configuration

When modifying PWA settings in `vite.config.ts`:

- **Manifest**: Keep app name, icons, and theme consistent
- **Cache Strategy**: 
  - Static assets: CacheFirst
  - API calls: NetworkFirst with offline fallback
  - ML models: CacheFirst with long expiration
- **Maximum cache size**: Set appropriately for ML models (currently 50MB)
- **Update strategy**: autoUpdate to ensure users get latest fixes

### 6. AI/ML Integration

**Model Management**:
- Models should be loaded lazily and cached
- Show loading states during model initialization
- Handle errors gracefully (model not loaded, out of memory, etc.)
- Use Web Workers when possible for intensive computations

**Image Processing**:
- Validate image format and size before processing
- Provide preview before diagnosis
- Compress images if needed to reduce memory usage
- Support both camera capture and file upload

### 7. Data Storage (IndexedDB/Dexie)

**Schema Design**:
- Keep schemas simple and versioned
- Use appropriate indexes for queries
- Handle migration when schema changes

**Data Management**:
- Store diagnosis history locally
- Store user preferences and settings
- Cache ML models and intermediate results
- Implement data cleanup/size limits

### 8. Testing & Quality

**Before Committing**:
1. Run `npm run lint` - Fix all linting errors
2. Run `npm run build` - Ensure build succeeds
3. Test offline functionality - Disable network and test features
4. Test in all supported languages
5. Test on mobile viewport (this is a mobile-first app)

**Manual Testing Checklist**:
- [ ] App works offline after installation
- [ ] Camera/file upload functions properly
- [ ] AI diagnosis completes successfully
- [ ] Results are saved to history
- [ ] Language switching works
- [ ] PWA can be installed
- [ ] Service worker updates correctly

### 9. Security Considerations

- No external API calls that leak user data
- All data stays on device (privacy-first)
- Validate all user inputs
- Sanitize file uploads
- Follow secure coding practices

### 10. Common Tasks

**Adding a new page**:
1. Create component in `src/pages/`
2. Add route in `App.tsx`
3. Add navigation in `Header` component
4. Add translations for new page text

**Adding translations**:
1. Add keys to `src/lib/i18n/translations.ts`
2. Provide English, Amharic, and Oromo translations
3. Use `t('your.key')` from `useLanguage()` hook

**Adding a new UI component**:
1. Use shadcn/ui CLI: `npx shadcn@latest add [component]`
2. Or create custom component in `src/components/`
3. Follow existing patterns and styling

**Modifying ML models**:
1. Update model loading logic
2. Update cache configuration in `vite.config.ts`
3. Test thoroughly offline
4. Document model requirements

## Architecture Principles

1. **Offline-First**: Network is optional, not required
2. **Privacy-First**: All data stays on device
3. **Mobile-First**: Design for smallest screens first
4. **Progressive Enhancement**: Core features work without JavaScript when possible
5. **Performance**: Fast loading and smooth interactions even on low-end devices

## Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Hugging Face Transformers.js](https://huggingface.co/docs/transformers.js)
- [shadcn/ui](https://ui.shadcn.com/)
- [Dexie.js](https://dexie.org/)

## Important Notes

- This app is for **Ethiopian farmers** - consider limited connectivity and device capabilities
- **Offline functionality is non-negotiable** - it's the core value proposition
- **Test with actual offline scenarios** - don't just simulate
- **Keep it simple** - Complexity is the enemy of reliability in offline apps
- **Think about data limits** - Many users have limited storage on their devices

## When in Doubt

- Prioritize offline functionality over new features
- Choose simplicity over cleverness
- Test on the actual target device/network conditions when possible
- Ask for clarification if requirements conflict with offline-first principles

---

**Remember**: This app serves farmers who may have limited internet access. Every feature should enhance their ability to diagnose crop problems quickly and reliably, even when completely offline. Make it great, make it crazy good, but most importantly, make it work offline! 🌾📱
