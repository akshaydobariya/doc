# 🚀 Appointment Widget - Quick Start Guide

## ✅ What's Been Created

I've created a complete **embeddable appointment booking widget** that you can integrate into any website!

### 📦 Files Created:

1. **`/frontend/src/components/widget/AppointmentWidget.js`** - Main widget component
2. **`/frontend/src/pages/WidgetPage.js`** - Standalone page for embedding
3. **`/frontend/public/widget-embed.html`** - Demo page with examples
4. **`/WIDGET_EMBED_GUIDE.md`** - Complete documentation

---

## 🎯 How to Use It

### Option 1: View the Demo Page

Open your browser and visit:
```
http://localhost:3000/widget-embed.html
```

This page shows **4 different examples** of the widget with different themes and colors!

### Option 2: Test the Widget Directly

Visit the widget URL:
```
http://localhost:3000/widget
```

### Option 3: Embed on Your Website

Add this code to ANY website (HTML, WordPress, Shopify, etc.):

```html
<iframe
  src="http://localhost:3000/widget?theme=light&primaryColor=%230EA5E9"
  width="100%"
  height="700px"
  frameborder="0"
  style="border-radius: 16px;"
></iframe>
```

---

## 🎨 Customization Options

Change the URL parameters to customize:

### Light Theme with Blue
```
/widget?theme=light&primaryColor=%230EA5E9
```

### Dark Theme with Purple
```
/widget?theme=dark&primaryColor=%238B5CF6
```

### Compact Mode (for sidebars)
```
/widget?compact=true&primaryColor=%2310B981
```

### Pre-select a Doctor
```
/widget?doctorId=YOUR_DOCTOR_ID&theme=light
```

---

## 🌈 Color Examples

| Color | Hex | URL Parameter |
|-------|-----|---------------|
| Sky Blue | #0EA5E9 | `%230EA5E9` |
| Purple | #8B5CF6 | `%238B5CF6` |
| Green | #10B981 | `%2310B981` |
| Red | #EF4444 | `%23EF4444` |
| Orange | #F97316 | `%23F97316` |

---

## 💡 Quick Integration Examples

### WordPress
```php
<iframe
  src="http://yoursite.com/widget?theme=light"
  width="100%"
  height="700px"
  frameborder="0"
></iframe>
```

### React Component
```jsx
import AppointmentWidget from './components/widget/AppointmentWidget';

<AppointmentWidget
  apiUrl="http://localhost:5000/api"
  theme="light"
  primaryColor="#0EA5E9"
  onBookingComplete={(appointment) => {
    console.log('Booked!', appointment);
  }}
/>
```

### Modal Popup
```html
<button onclick="showBookingWidget()">Book Now</button>

<script>
function showBookingWidget() {
  const modal = document.createElement('div');
  modal.innerHTML = `
    <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.5); display: flex; align-items: center;
                justify-content: center; z-index: 9999;">
      <div style="width: 90%; max-width: 900px; background: white;
                  border-radius: 16px; overflow: hidden;">
        <iframe src="http://localhost:3000/widget"
                width="100%" height="700px" frameborder="0"></iframe>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.onclick = () => modal.remove();
}
</script>
```

---

## 🎉 Key Features

✅ **No Authentication Required** - Anyone can book appointments
✅ **Fully Customizable** - Match your brand colors
✅ **Responsive Design** - Works on all devices
✅ **Light & Dark Themes** - Choose what fits your site
✅ **Event Callbacks** - Get notified when booking completes
✅ **Compact Mode** - Perfect for sidebars
✅ **Multiple Integration Methods** - iFrame, React, Modal

---

## 📚 Full Documentation

For complete documentation, see:
- **[WIDGET_EMBED_GUIDE.md](./WIDGET_EMBED_GUIDE.md)** - Complete embedding guide
- **[http://localhost:3000/widget-embed.html](http://localhost:3000/widget-embed.html)** - Live examples

---

## 🔗 Quick Links

- **Widget URL:** `http://localhost:3000/widget`
- **Demo Page:** `http://localhost:3000/widget-embed.html`
- **Patient Dashboard:** `http://localhost:3000/client/dashboard`

---

## 🎯 Next Steps

1. **Test the widget** at `http://localhost:3000/widget`
2. **View examples** at `http://localhost:3000/widget-embed.html`
3. **Customize colors** using URL parameters
4. **Embed** on your website using the iframe code
5. **Track bookings** using event callbacks

---

## 💬 Need Help?

See the full documentation in **WIDGET_EMBED_GUIDE.md** for:
- Advanced configuration
- CORS setup
- Analytics integration
- Troubleshooting
- Best practices

Happy booking! 🎉
