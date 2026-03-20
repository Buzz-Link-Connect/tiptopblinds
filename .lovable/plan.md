

## Plan: Replace Linen-Look Polyester Section Image

### What we're doing
Replacing the image in the "Linen-Look Polyester Sheer Curtains – Affordable Elegance for Every Melbourne Home" section with the new Berwick project image from the provided Dropbox link.

### Steps

1. **Download the image** from the Dropbox URL and save it as `public/images/linen-look-berwick.jpg`

2. **Update `src/pages/SheerCurtainsPage.tsx`**:
   - Change the `AnimatedSection` at line 607 to use the new image path `/images/linen-look-berwick.jpg` instead of the imported `linenLookMolesworth` asset
   - Update the caption from "Linen-Look Polyester • Molesworth Project" to "Linen-Look Polyester • Berwick Project"
   - The image will remain responsive as the `AnimatedSection` component already handles responsive display

