# 🏥 Healthcare Appointment Booking Widget - Embed Guide

## Overview

The Healthcare Appointment Booking Widget is a fully customizable, embeddable component that allows you to integrate appointment scheduling functionality into any website. No authentication required for end-users!

## 🚀 Quick Start

### Method 1: iFrame Embed (Simplest)

Add this code to your website:

```html
<iframe
  src="http://localhost:3000/widget?theme=light&primaryColor=%230EA5E9"
  width="100%"
  height="700px"
  frameborder="0"
  style="border-radius: 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"
></iframe>
```

### Method 2: Modal/Popup Integration

```html
<!-- Button to trigger widget -->
<button id="book-appointment" style="
  background: #0EA5E9;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
">
  Book Appointment
</button>

<!-- Modal overlay -->
<div id="widget-modal" style="
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  z-index: 9999;
  align-items: center;
  justify-content: center;
">
  <div style="
    position: relative;
    width: 90%;
    max-width: 900px;
    background: white;
    border-radius: 16px;
    overflow: hidden;
  ">
    <button id="close-modal" style="
      position: absolute;
      top: 16px;
      right: 16px;
      background: white;
      border: none;
      font-size: 24px;
      cursor: pointer;
      z-index: 10000;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    ">×</button>
    <iframe
      id="appointment-widget"
      width="100%"
      height="700px"
      frameborder="0"
    ></iframe>
  </div>
</div>

<script>
  const widgetUrl = 'http://localhost:3000/widget?theme=light&primaryColor=%230EA5E9';

  // Show modal
  document.getElementById('book-appointment').addEventListener('click', function() {
    const modal = document.getElementById('widget-modal');
    const iframe = document.getElementById('appointment-widget');
    iframe.src = widgetUrl;
    modal.style.display = 'flex';
  });

  // Close modal
  document.getElementById('close-modal').addEventListener('click', function() {
    document.getElementById('widget-modal').style.display = 'none';
  });

  // Listen for booking completion
  window.addEventListener('message', function(event) {
    if (event.data.type === 'APPOINTMENT_BOOKED') {
      console.log('Booking completed!', event.data.data);
      alert('✅ Appointment booked successfully!');
      document.getElementById('widget-modal').style.display = 'none';
    }
  });
</script>
```

### Method 3: React Component Integration

```jsx
import AppointmentWidget from './components/widget/AppointmentWidget';

function MyApp() {
  const handleBookingComplete = (appointment) => {
    console.log('Booking completed!', appointment);
    alert('✅ Appointment booked successfully!');
  };

  return (
    <div>
      <AppointmentWidget
        apiUrl="http://localhost:5000/api"
        theme="light"
        primaryColor="#0EA5E9"
        compact={false}
        showHeader={true}
        onBookingComplete={handleBookingComplete}
      />
    </div>
  );
}
```

## ⚙️ Configuration Options

### URL Parameters (for iFrame)

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `apiUrl` | string | `http://localhost:5000/api` | Your backend API base URL |
| `theme` | `light` \| `dark` | `light` | Widget color theme |
| `primaryColor` | string (hex) | `#0EA5E9` | Primary brand color (URL encoded) |
| `compact` | `true` \| `false` | `false` | Use compact layout for sidebars |
| `doctorId` | string | `null` | Pre-select a specific doctor |
| `showHeader` | `true` \| `false` | `true` | Show section headers and titles |

### React Props (for Component)

```typescript
interface AppointmentWidgetProps {
  apiUrl?: string;                    // Backend API URL
  theme?: 'light' | 'dark';           // Color theme
  primaryColor?: string;              // Brand color (hex)
  compact?: boolean;                  // Compact layout
  defaultDoctorId?: string | null;   // Pre-selected doctor
  showHeader?: boolean;               // Show headers
  onBookingComplete?: (appointment: any) => void; // Callback
}
```

## 🎨 Customization Examples

### Example 1: Light Theme with Cyan Color
```
/widget?theme=light&primaryColor=%230EA5E9
```

### Example 2: Dark Theme with Purple
```
/widget?theme=dark&primaryColor=%238B5CF6
```

### Example 3: Compact Widget with Green
```
/widget?compact=true&primaryColor=%2310B981&showHeader=false
```

### Example 4: Pre-select Doctor
```
/widget?doctorId=6123456789abcdef12345678&theme=light
```

### Example 5: Custom Brand Color (Red)
```
/widget?theme=light&primaryColor=%23EF4444
```

## 🎯 Color Palette Examples

| Brand | Hex Code | URL Encoded |
|-------|----------|-------------|
| Sky Blue | `#0EA5E9` | `%230EA5E9` |
| Purple | `#8B5CF6` | `%238B5CF6` |
| Green | `#10B981` | `%2310B981` |
| Red | `#EF4444` | `%23EF4444` |
| Orange | `#F97316` | `%23F97316` |
| Pink | `#EC4899` | `%23EC4899` |
| Indigo | `#6366F1` | `%236366F1` |

## 📡 Event Communication

The widget sends messages to the parent window when important events occur:

```javascript
// Listen for widget events
window.addEventListener('message', function(event) {
  switch(event.data.type) {
    case 'APPOINTMENT_BOOKED':
      console.log('New appointment:', event.data.data);
      // event.data.data contains full appointment details
      // Show success message, close modal, redirect, etc.
      break;
  }
});
```

### Event Types

| Event Type | Data | Description |
|------------|------|-------------|
| `APPOINTMENT_BOOKED` | `{ _id, doctor, slot, patient, ... }` | Fired when booking is confirmed |

## 🔧 Advanced Integration

### WordPress Integration

```php
<!-- Add to your WordPress template or use a shortcode -->
<div class="healthcare-widget-container">
  <iframe
    src="<?php echo esc_url('http://yoursite.com/widget'); ?>?theme=light&primaryColor=%230EA5E9"
    width="100%"
    height="700px"
    frameborder="0"
    style="border-radius: 16px;"
  ></iframe>
</div>
```

### Shopify Integration

```liquid
<!-- Add to your Shopify theme -->
<div class="appointment-widget">
  <iframe
    src="{{ shop.metafields.custom.widget_url | default: 'http://yoursite.com/widget' }}?theme=light"
    width="100%"
    height="700px"
    frameborder="0"
  ></iframe>
</div>
```

### Wix Integration

1. Add an **HTML iframe** element
2. Click **Enter Code**
3. Paste the iframe code:

```html
<iframe
  src="http://yoursite.com/widget?theme=light&primaryColor=%230EA5E9"
  width="100%"
  height="700"
  frameborder="0"
></iframe>
```

### Squarespace Integration

1. Add a **Code Block**
2. Paste:

```html
<div style="border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
  <iframe
    src="http://yoursite.com/widget?theme=light"
    width="100%"
    height="700"
    frameborder="0"
  ></iframe>
</div>
```

## 📱 Responsive Design

The widget is fully responsive and adapts to different screen sizes:

```html
<!-- Responsive container -->
<div style="max-width: 900px; margin: 0 auto; padding: 20px;">
  <iframe
    src="http://yoursite.com/widget"
    width="100%"
    height="700px"
    frameborder="0"
    style="border-radius: 16px;"
  ></iframe>
</div>
```

## 🔒 CORS Configuration

If your widget is on a different domain than your website, configure CORS on your backend:

```javascript
// Express.js example
app.use(cors({
  origin: ['https://yourwebsite.com', 'https://www.yourwebsite.com'],
  credentials: true
}));
```

## 📊 Analytics Integration

Track widget usage with Google Analytics:

```javascript
window.addEventListener('message', function(event) {
  if (event.data.type === 'APPOINTMENT_BOOKED') {
    // Google Analytics 4
    gtag('event', 'appointment_booked', {
      'event_category': 'Healthcare',
      'event_label': event.data.data.doctor?.name,
      'value': event.data.data._id
    });

    // Facebook Pixel
    fbq('track', 'Schedule', {
      content_name: 'Appointment Booking',
      content_category: 'Healthcare'
    });
  }
});
```

## 🚦 Testing

### Test the Widget

1. **Local Testing:**
   ```
   http://localhost:3000/widget
   ```

2. **View Examples:**
   ```
   http://localhost:3000/widget-embed.html
   ```

3. **Test Different Themes:**
   - Light: `/widget?theme=light`
   - Dark: `/widget?theme=dark`

4. **Test Compact Mode:**
   ```
   /widget?compact=true
   ```

## 🐛 Troubleshooting

### Widget not loading?
- Check if the URL is accessible
- Verify CORS settings
- Check browser console for errors

### Booking not working?
- Verify `apiUrl` parameter is correct
- Check backend API is running
- Verify network connectivity

### Styling issues?
- Try different `theme` values
- Adjust `primaryColor` parameter
- Check iframe dimensions

## 📝 Best Practices

1. **Always use HTTPS** in production
2. **Set proper iframe dimensions** for your layout
3. **Handle booking events** to show user feedback
4. **Test on mobile devices** before deploying
5. **Use URL encoding** for color codes
6. **Monitor API performance** to ensure smooth booking

## 🆘 Support

For issues or questions:
- Check the [Main README](./README.md)
- Review example implementations in `/widget-embed.html`
- Contact your development team

## 📄 License

Same as main project license
