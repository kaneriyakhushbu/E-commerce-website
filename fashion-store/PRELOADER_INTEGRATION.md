# Preloader Integration Guide

## Files Created

### Components
- `components/preloader.tsx` - Main preloader component with rotating ring animation
- `components/layout-with-preloader.tsx` - Layout wrapper that includes preloader

### Logo Assets
- `public/logo.svg` - Full logo in SVG format (transparent background)
- `public/favicon.svg` - Favicon version of the logo

## Integration Steps

### 1. Update your main layout or page component

Replace your current layout with the new preloader-enabled layout:

```tsx
import { LayoutWithPreloader } from "@/components/layout-with-preloader"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LayoutWithPreloader>
          {children}
        </LayoutWithPreloader>
      </body>
    </html>
  )
}
```

### 2. Update favicon in your HTML head

Add to your `app/layout.tsx` or `pages/_document.tsx`:

```tsx
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/favicon.svg" />
```

### 3. Preloader Features

- **Duration**: 2.5 seconds loading time
- **Animation**: Dual rotating rings (outer black, inner gold)
- **Background**: Light gradient (gray-50 to white)
- **Fade-out**: Smooth 500ms opacity transition
- **Logo**: Centered with subtle pulse animation
- **Loading text**: "Loading..." below the animation

### 4. Customization Options

#### Change loading duration:
```tsx
// In preloader.tsx, modify the timeout value
const timer = setTimeout(() => {
  setIsLoading(false)
}, 3000) // Change to 3 seconds
```

#### Change colors:
```tsx
// Modify ring colors in preloader.tsx
border-t-black // Outer ring accent
border-b-yellow-500 // Inner ring accent
```

#### Change background:
```tsx
// Modify background gradient
bg-gradient-to-br from-gray-50 to-white
```

## Style Features

- **Modern**: Clean, minimal design with subtle gradients
- **Professional**: Elegant typography and smooth animations  
- **Responsive**: Works on all screen sizes
- **Performance**: Lightweight with CSS animations only
- **Accessible**: Proper contrast ratios and smooth transitions

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support  
- Safari: Full support
- Mobile browsers: Full support

The preloader uses only CSS animations and standard web technologies for maximum compatibility.