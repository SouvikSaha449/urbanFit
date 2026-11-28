export const USER_FLOW_JOURNEYS = [
  {
    id: 'discovery',
    title: '1. Discovery & Navigation',
    icon: 'fa-compass',
    description: 'Header, responsive navigation tiers, search autocomplete, and homepage CTAs.',
    steps: [
      {
        id: 'disc-hero-cta',
        title: 'Homepage Hero CTAs',
        page: 'Homepage (/)',
        viewport: 'All Screen Sizes',
        link: '/',
        description: 'Verify "Shop Men" & "Shop Women" buttons navigate to the appropriate category catalog.',
        action: 'On the homepage hero banner, click or tap the "Shop Men" and "Shop Women" action buttons.',
        expectedBehaviour: 'Clicking "Shop Men" navigates directly to /products?group=men with only men’s items shown. Clicking "Shop Women" navigates to /products?group=women with only women’s dresses, tops, and pants. No 404 error or full page reload occurs.',
        criteria: 'Catalog renders products filtered strictly by the chosen gender group without mixed-gender bleed.'
      },
      {
        id: 'disc-mobile-nav',
        title: 'Mobile Bottom Nav & Drawer',
        page: 'Homepage (/) & All Pages',
        viewport: 'Mobile (< 640px)',
        link: '/',
        description: 'Verify sticky bottom bar has [Home, Shop, Wishlist, Cart, Account] and top hamburger opens category drawer.',
        action: 'Open the Homepage (/) in mobile view (<640px). Look at the bottom of the screen, then tap the hamburger (☰) menu button in the top header.',
        expectedBehaviour: 'A dark sticky bottom dock stays anchored at the bottom edge across the homepage displaying 5 navigation buttons: Home (highlighted active), Shop, Wishlist (with active counter badge), Cart (with item count badge), and Account. Tapping the top hamburger button slides open the full-height navigation drawer with category links (Men, Women, Accessories, Sale) and currency selector.',
        criteria: 'Bottom dock is pinned to the bottom of the homepage and all pages (<640px); hamburger drawer slides smoothly and dismisses via tap outside or close icon.'
      },
      {
        id: 'disc-tablet-nav',
        title: 'Tablet Header Tier',
        page: 'All Pages (Header)',
        viewport: 'Tablet (768px – 1023px)',
        link: '/',
        description: 'Check tablet right-side icons [Search, Wishlist ♡, Profile 👤, Cart 🛍] are visible with no dead zones.',
        action: 'Set screen width between 768px and 1023px (iPad view). Inspect the right hand side of the main header.',
        expectedBehaviour: 'Four interactive icons are clearly rendered side-by-side: Search icon, Wishlist (♡ with count badge), Account/Profile (👤), and Shopping Bag (🛍 with item badge). None of these icons are clipped or hidden behind hamburger menus.',
        criteria: 'Wishlist and Profile icons remain directly clickable at tablet widths with no missing navigation targets.'
      },
      {
        id: 'disc-search',
        title: 'Header Search Autocomplete',
        page: 'All Pages (Header Search Bar)',
        viewport: 'All Screen Sizes',
        link: '/products?search=Hoodie',
        description: 'Type keywords like "Hoodie" or "Linen" and verify live matching suggestions.',
        action: 'Click the Search input/icon in the header and type "Hoodie" or "Pant". Press Enter or select a suggestion.',
        expectedBehaviour: 'As you type, an autocomplete dropdown appears immediately below the input showing matched product titles, thumbnails, and prices. Pressing Enter or clicking a result redirects to /products?search=... with only matching products listed.',
        criteria: 'Live autocomplete displays matching products within 300ms; pressing Enter navigates without page crash.'
      }
    ]
  },
  {
    id: 'catalog',
    title: '2. Catalog & PLP Browsing',
    icon: 'fa-table-cells-large',
    description: 'Product grid, color swatches, filter sidebar/drawer, and quick add modals.',
    steps: [
      {
        id: 'cat-swatches-desktop',
        title: 'Desktop Color Swatches Hover Preview',
        page: 'Catalog Page (/products)',
        viewport: 'Desktop (≥ 1024px)',
        link: '/products',
        description: 'Hover over color dots on catalog cards on desktop (≥ 1024px).',
        action: 'On desktop, hover your cursor across the color circles located under any product title (e.g. Classic Oxford Shirt or Kyoto Pant).',
        expectedBehaviour: 'The product card hero image instantly swaps to show the item in that hovered colorway. The active color dot displays a ring border around it.',
        criteria: 'Product card image dynamically previews the hovered color without causing page jumps or layout shift.'
      },
      {
        id: 'cat-swatches-mobile',
        title: 'Mobile Color Swatches Touch Preview',
        page: 'Catalog Page (/products)',
        viewport: 'Mobile (< 768px)',
        link: '/products',
        description: 'Tap color dots on catalog cards on mobile (< 768px).',
        action: 'On mobile view, tap on the circular color swatches below product names.',
        expectedBehaviour: 'The product card image updates in-place to that colorway. The card does NOT prematurely navigate to the detail page (touch event is captured by the swatch).',
        criteria: 'Tapping a color swatch updates the image preview in place without triggering page navigation.'
      },
      {
        id: 'cat-swatches-url',
        title: 'Color Persistence into PDP Link',
        page: 'Catalog (/products) → PDP (/product/:id)',
        viewport: 'All Screen Sizes',
        link: '/products',
        description: 'Click a product card after selecting a color swatch.',
        action: 'Select a non-default color swatch on a product card, then click the product card title or image to open its PDP.',
        expectedBehaviour: 'The product detail page opens with the URL parameter ?color=... matching the chosen color. The detail page hero photo and selected color chip immediately reflect that chosen color.',
        criteria: 'PDP preserves the color query parameter from the catalog card and highlights the corresponding swatch.'
      },
      {
        id: 'cat-filter-sidebar',
        title: 'Filter Sidebar (Tablet & Desktop)',
        page: 'Catalog Page (/products)',
        viewport: 'Tablet & Desktop (≥ 768px)',
        link: '/products',
        description: 'Filter by category, price, or size on tablet (768px+) and desktop.',
        action: 'Check a category box (e.g. "Tops"), select a size chip (e.g. "M"), or drag the price slider in the left sidebar.',
        expectedBehaviour: 'The sidebar stays docked. The product grid updates instantly to show matching items. Removable filter chips appear above the grid with "✕" badges alongside a "Clear All" button.',
        criteria: 'Grid filters accurately; active filter pills appear and can be cleared individually or all at once.'
      },
      {
        id: 'cat-filter-mobile',
        title: 'Mobile Filter Bottom Sheet',
        page: 'Catalog Page (/products)',
        viewport: 'Mobile (< 768px)',
        link: '/products',
        description: 'Tap "Filters & Sort" button on mobile view.',
        action: 'On mobile view, tap the "Filters & Sort" pill button located right above the product grid.',
        expectedBehaviour: 'A bottom sheet drawer slides up smoothly over the screen with Category, Size, Price Range, and Sort options. Tapping "Apply Filters" closes the sheet and applies the filters to the grid.',
        criteria: 'Bottom sheet opens without jitter, retains selected filter checkboxes, and applies criteria accurately.'
      },
      {
        id: 'cat-quick-add',
        title: 'Quick Add / Quick View Modal',
        page: 'Catalog Page (/products)',
        viewport: 'All Screen Sizes',
        link: '/products',
        description: 'Tap "+" icon on mobile or hover "Quick Add" on desktop.',
        action: 'On desktop, hover over a card and click "Quick View"; on mobile, tap the "+" button on the product image.',
        expectedBehaviour: 'A modal dialog opens displaying the product gallery, price, star ratings, color options, size buttons, and an "Add to Bag" button. Selecting a size and adding to bag increments the cart badge without leaving the catalog page.',
        criteria: 'Modal opens centered with backdrop blur; items can be added directly to cart without full navigation.'
      }
    ]
  },
  {
    id: 'pdp',
    title: '3. Product Detail Page (PDP)',
    icon: 'fa-shirt',
    description: 'Size picker, sticky mobile dock, sold-out lead capture, and product cross-sells.',
    steps: [
      {
        id: 'pdp-size-validation',
        title: 'Size Selection Guard',
        page: 'Product Detail Page (/product/uf-men-01)',
        viewport: 'All Screen Sizes',
        link: '/product/uf-men-01',
        description: 'Tap "Add to Bag" without picking a size.',
        action: 'Open any clothing product page and click the primary "Add to Bag" button without selecting a size pill first.',
        expectedBehaviour: 'The item is blocked from being added to the cart. An inline alert appears: "Please choose a size before adding to bag". The size selector section draws focus.',
        criteria: 'Form validation prevents size-less cart additions and shows an obvious error notice.'
      },
      {
        id: 'pdp-add-bag',
        title: 'Add to Bag Feedback',
        page: 'Product Detail Page (/product/uf-men-01)',
        viewport: 'All Screen Sizes',
        link: '/product/uf-men-01',
        description: 'Select a size and tap "Add to Bag".',
        action: 'Select a size chip (e.g. "L") and click "Add to Bag".',
        expectedBehaviour: 'The button text switches to "✓ Added to Bag" with an animated confirmation. A slide-in toast notification appears confirming the addition with "View Bag" and "Checkout" shortcuts. The header bag count increments by 1.',
        criteria: 'Add to Bag provides instant visual feedback and increases the global cart counter.'
      },
      {
        id: 'pdp-sticky-dock',
        title: 'Sticky Action Dock (Mobile & Tablet)',
        page: 'Product Detail Page (/product/uf-men-01)',
        viewport: 'Mobile & Tablet (< 1024px)',
        link: '/product/uf-men-01',
        description: 'Scroll down past 380px on phone and tablet.',
        action: 'Scroll down the page past the main product images and top button (past 380px vertical scroll).',
        expectedBehaviour: 'On mobile: A fixed bottom bar docks to the bottom edge with product thumbnail, price, and an action button ("Select Size" or "Add to Bag"). On tablet: A centered floating pill dock appears. Tapping "Select Size" smoothly scrolls back up to the size picker.',
        criteria: 'Sticky action dock appears automatically on scroll down and disappears when scrolled back to the top.'
      },
      {
        id: 'pdp-soldout-notify',
        title: 'Sold Out "Notify Me" Lead Capture',
        page: 'Product Detail Page (/product/uf-acc-03)',
        viewport: 'All Screen Sizes',
        link: '/product/uf-acc-03',
        description: 'Check sold-out handling on PDP and sticky mobile dock.',
        action: 'Navigate to an out-of-stock product (or item with stock 0). On mobile, scroll down and tap the sticky bottom button.',
        expectedBehaviour: 'The "Add to Bag" button is replaced with "Sold Out". A "Notify Me When Available" section appears with an email input. On mobile, the sticky dock shows "Notify When Available"; tapping it smoothly scrolls directly to the email input.',
        criteria: 'Sold-out items disallow cart additions and offer an email notification form that smoothly scrolls into view.'
      },
      {
        id: 'pdp-complete-look',
        title: 'Complete The Look Section',
        page: 'Product Detail Page (/product/uf-men-01)',
        viewport: 'All Screen Sizes',
        link: '/product/uf-men-01',
        description: 'Inspect Complete The Look bundle items below main product info.',
        action: 'Scroll below the product description to the "Complete The Look" or "Pairs Well With" section.',
        expectedBehaviour: 'Curated styling recommendations render with high-res thumbnails, prices, and direct links. On mobile/tablet, items scroll horizontally in a touch-friendly carousel.',
        criteria: 'Related look items render cleanly without layout overflow and link to valid product pages.'
      }
    ]
  },
  {
    id: 'cart',
    title: '4. Cart & Bag Management',
    icon: 'fa-bag-shopping',
    description: 'Slide-out mini-cart, currency conversion, free shipping threshold, and promo codes.',
    steps: [
      {
        id: 'cart-drawer',
        title: 'Mini Cart Drawer Slide-out',
        page: 'Any Page (Header Bag Trigger)',
        viewport: 'All Screen Sizes',
        link: '/products',
        description: 'Tap the Cart icon in the header or on a toast notification.',
        action: 'Click the shopping bag icon (🛍) in the header or "View Bag" on a toast alert.',
        expectedBehaviour: 'A mini-cart drawer slides out from the right over a dim backdrop. It displays item thumbnails, selected sizes/colors, quantity steppers (+/-), subtotal, and a free shipping progress bar toward ₹999.',
        criteria: 'Cart drawer animates smoothly without freezing; backdrop click or close button dismisses it.'
      },
      {
        id: 'cart-currency',
        title: 'Multi-Currency Conversion',
        page: 'Cart Page (/cart) & Header',
        viewport: 'All Screen Sizes',
        link: '/cart',
        description: 'Toggle currency switcher (INR ₹ / USD $ / EUR €) in header or mobile drawer.',
        action: 'Open the currency dropdown in the header or mobile drawer and select USD ($) or EUR (€).',
        expectedBehaviour: 'All product prices, subtotal, shipping fees, discounts, and grand totals immediately convert to the selected currency with the correct symbol ($ / € / ₹).',
        criteria: 'Currency conversion updates across all views immediately without undefined or NaN formatting errors.'
      },
      {
        id: 'cart-promo-code',
        title: 'Promo Code Application',
        page: 'Cart Page (/cart) & Checkout',
        viewport: 'All Screen Sizes',
        link: '/cart',
        description: 'Enter coupon code "URBAN10" or "FIT20" on cart page or order summary.',
        action: 'In the Promo Code input box, enter "URBAN10" (10% discount) or "FIT20" (20% discount) and click "Apply".',
        expectedBehaviour: 'A green discount tag appears (e.g. "-₹XXX (10% OFF)"). The Discount row appears in the breakdown and the final total updates immediately. Entering an invalid code displays a red error notice.',
        criteria: 'Valid promo code recalculates order total accurately; invalid code displays an inline error message.'
      },
      {
        id: 'cart-undo-remove',
        title: 'Item Removal with Undo Toast',
        page: 'Cart Page (/cart)',
        viewport: 'All Screen Sizes',
        link: '/cart',
        description: 'Remove an item from the cart.',
        action: 'Click the trash icon or "Remove" button next to any item in the shopping cart.',
        expectedBehaviour: 'The item disappears from the cart list and the subtotal updates. A toast notification appears with an "Undo" action button. Clicking "Undo" immediately restores the removed item back into the cart.',
        criteria: 'Item is removed with undo capability; clicking Undo restores the item, its quantity, and updates the total.'
      }
    ]
  },
  {
    id: 'checkout',
    title: '5. Checkout & Mobile Accordion',
    icon: 'fa-lock',
    description: 'Mobile top order summary accordion, 2-step progression, and inline validations.',
    steps: [
      {
        id: 'chk-mobile-accordion',
        title: 'Mobile Order Summary Accordion',
        page: 'Checkout Page (/checkout)',
        viewport: 'Mobile (< 768px)',
        link: '/checkout',
        description: 'Open /checkout on mobile viewport.',
        action: 'Add an item to your cart and navigate to /checkout on mobile (< 768px). Inspect the top of the screen.',
        expectedBehaviour: 'At the very top of the page (above the contact fields), a collapsible "Order Summary" bar renders showing total items and the grand total price with a toggle chevron. Tapping it smoothly expands the item breakdown downward.',
        criteria: 'Order summary is positioned at the top on mobile, collapsed by default, and expands/collapses cleanly on tap.'
      },
      {
        id: 'chk-continue-cta',
        title: 'Mobile Direct "Continue to Payment" CTA',
        page: 'Checkout Page (/checkout)',
        viewport: 'Mobile (< 768px)',
        link: '/checkout',
        description: 'Check bottom of Contact & Address form on mobile.',
        action: 'On mobile /checkout, scroll down to the bottom of the address inputs in Step 1.',
        expectedBehaviour: 'A large, full-width "Continue to Payment →" button is directly visible below the address fields. The user does not need to expand the order summary to advance to the next step.',
        criteria: 'Prominent mobile button allows direct advancement to Step 2 without extra scrolling or hidden menus.'
      },
      {
        id: 'chk-form-validation',
        title: 'Real-Time Contact & PIN Validation',
        page: 'Checkout Page (/checkout)',
        viewport: 'All Screen Sizes',
        link: '/checkout',
        description: 'Enter invalid phone (e.g. 5 digits) or invalid PIN (e.g. 3 digits).',
        action: 'In Step 1 of checkout, enter an invalid phone number ("98765") and invalid postal code ("123"). Then try to submit.',
        expectedBehaviour: 'Clear red inline error messages appear under each field (e.g. "Phone number must be 10 digits", "PIN code must be 6 digits"). As soon as you enter the 10th or 6th valid digit, the error clears immediately in real-time.',
        criteria: 'Form blocks progression on invalid inputs and validates fields dynamically without requiring page submit.'
      },
      {
        id: 'chk-payment-selection',
        title: 'Payment Method Step 2',
        page: 'Checkout Page (/checkout)',
        viewport: 'All Screen Sizes',
        link: '/checkout',
        description: 'Advance to Step 2 and choose COD, UPI, or Card.',
        action: 'Advance to Step 2 (Payment) and click between Cash on Delivery (COD), UPI, or Card.',
        expectedBehaviour: 'The selected payment card highlights with a border and radio indicator. UPI displays a UPI ID prompt or QR code; Card displays card number/expiry/CVV inputs. Clicking "Place Order" completes checkout.',
        criteria: 'Payment methods switch options accurately and "Place Order" submits the order.'
      }
    ]
  },
  {
    id: 'firebase',
    title: '6. Firebase Backend & Authentication',
    icon: 'fa-fire',
    description: 'Email/password, Google 1-Tap OAuth, Phone SMS OTP, and Cloud Firestore sync.',
    steps: [
      {
        id: 'fb-signup',
        title: 'Email & Password Account Creation',
        page: 'Sign Up Page (/signup)',
        viewport: 'All Screen Sizes',
        link: '/signup',
        description: 'Create a new account on /signup with Name, Email, Phone, and Password.',
        action: 'Enter a valid Name, Email, Phone, and 6+ character Password, then click "Create Account".',
        expectedBehaviour: 'Firebase Auth creates a new user account. A Firestore document is provisioned at users/{uid} with user profile data and ₹250 signup bonus credits. User is logged in and redirected with a welcome toast.',
        criteria: 'User document is created in Firestore and authentication session is initialized successfully.'
      },
      {
        id: 'fb-login',
        title: 'Email & Password Login & Error Handling',
        page: 'Login Page (/login)',
        viewport: 'All Screen Sizes',
        link: '/login',
        description: 'Log in with valid credentials; then test wrong password.',
        action: '1. Try logging in with a registered email and wrong password. 2. Then enter the correct password and log in.',
        expectedBehaviour: 'Wrong password shows a user-friendly error toast ("Invalid password. Please check your credentials"). Correct password logs in successfully and header updates with the user profile icon.',
        criteria: 'Auth errors are caught and surfaced clearly in toasts; valid login updates authentication state across app.'
      },
      {
        id: 'fb-google-oauth',
        title: 'Google 1-Tap OAuth Sign-In',
        page: 'Login (/login) & Signup (/signup)',
        viewport: 'All Screen Sizes',
        link: '/login',
        description: 'Tap "Google" button on login form to sign in via popup.',
        action: 'Click the "Continue with Google" button on either the login or signup page.',
        expectedBehaviour: 'A Google OAuth sign-in popup opens. Upon choosing an account, the user is authenticated, their Google profile photo and name sync to the app header, and their profile is created/linked in Firestore.',
        criteria: 'Google popup authentication completes smoothly and links user details to the UrbanFit account.'
      },
      {
        id: 'fb-phone-otp',
        title: 'Phone SMS OTP Sign-In',
        page: 'Login (/login) & Signup (/signup)',
        viewport: 'All Screen Sizes',
        link: '/login',
        description: 'Tap "Phone OTP" and verify with test mobile number.',
        action: 'Click "Sign in with Phone", enter a 10-digit mobile number, and request OTP.',
        expectedBehaviour: 'Invisible reCAPTCHA executes without user friction. An OTP 6-digit input view appears with a countdown timer. Entering the OTP verifies the session and completes sign-in.',
        criteria: 'Phone verification prompts OTP input and successfully authorizes the user session.'
      },
      {
        id: 'fb-cloud-sync',
        title: 'Cloud Firestore Real-Time Sync',
        page: 'Catalog (/products) & Wishlist (/wishlist)',
        viewport: 'All Screen Sizes',
        link: '/products',
        description: 'Add an item to Wishlist or place an order while authenticated.',
        action: 'While logged in, click the heart icon (♡) on 2 products. Then refresh the browser or navigate to /wishlist.',
        expectedBehaviour: 'The heart icons stay filled (♥) on refreshed pages. The Wishlist page renders both saved products fetched from the Firestore users/{uid}/wishlist subcollection in real time.',
        criteria: 'Wishlist and cart data persist to Firebase Cloud Firestore and restore on browser refresh.'
      }
    ]
  },
  {
    id: 'postpurchase',
    title: '7. Post-Purchase & Retention',
    icon: 'fa-award',
    description: 'Order tracking, PDF invoice download, profile management, and wishlist bulk add.',
    steps: [
      {
        id: 'post-order-confirmation',
        title: 'Order Confirmation Screen',
        page: 'Order Confirmation (/order-confirmation)',
        viewport: 'All Screen Sizes',
        link: '/checkout',
        description: 'Verify confirmation screen displays Order ID (e.g. UF...) and delivery estimate.',
        action: 'Complete any test checkout order (e.g. using Cash on Delivery) to reach the confirmation page.',
        expectedBehaviour: 'Displays a green success checkmark, unique order number (e.g. "UF-12345"), estimated delivery date (3-5 business days), ordered item list, and a "Track Order" button.',
        criteria: 'Confirmation screen gives clear order reference ID, delivery expectation, and tracking button.'
      },
      {
        id: 'post-order-tracking',
        title: 'Real-Time Order Tracking Page',
        page: 'Order Tracking Page (/track-order)',
        viewport: 'All Screen Sizes',
        link: '/track-order',
        description: 'Navigate to /track-order with an order ID.',
        action: 'Visit /track-order and enter an Order ID or click "Track Order" from order confirmation.',
        expectedBehaviour: 'Displays a 4-stage tracking timeline: Order Placed → Processing → Shipped (with Courier: BlueDart) → Out for Delivery → Delivered. The current stage is highlighted with active dates and status.',
        criteria: 'Order status stepper reflects tracking stage and displays logistics courier partner information.'
      },
      {
        id: 'post-invoice-pdf',
        title: 'PDF Invoice Generation',
        page: 'Profile Page > Orders Tab (/profile)',
        viewport: 'All Screen Sizes',
        link: '/profile',
        description: 'Go to Profile > Orders and click "Download Invoice".',
        action: 'Go to /profile, click the "Orders" tab, and click the "Download Invoice" button on an order row.',
        expectedBehaviour: 'A formatted PDF invoice document triggers download or print preview. The document includes the UrbanFit header logo, invoice number, itemized pricing, taxes (GST), and delivery address.',
        criteria: 'PDF invoice generates without errors and includes accurate order breakdown and branding.'
      },
      {
        id: 'post-wishlist-bulk',
        title: 'Wishlist Bulk "Add All to Bag"',
        page: 'Wishlist Page (/wishlist)',
        viewport: 'All Screen Sizes',
        link: '/wishlist',
        description: 'Add items to wishlist and test bulk addition.',
        action: 'Add 2 or more items to your wishlist, go to /wishlist, pick sizes, and click "Add All to Bag".',
        expectedBehaviour: 'All saved items with selected sizes are added into the shopping cart simultaneously. A toast notification confirms addition, and the header cart badge updates to reflect the total item count.',
        criteria: 'Bulk action adds all eligible wishlist products to cart in one click with toast confirmation.'
      }
    ]
  }
]
