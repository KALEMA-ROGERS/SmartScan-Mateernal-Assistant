# SmartScan - Maternal Health AI Assistant

## 📋 Overview

SmartScan is an AI-powered maternal health assistant designed to support healthcare professionals in low-resource settings. The application provides intelligent obstetric ultrasound analysis, patient management, and comprehensive reporting features to improve maternal healthcare outcomes.

## ✨ Features

- **AI-Powered Ultrasound Analysis**: Advanced image analysis for obstetric ultrasounds
- **Patient Management**: Comprehensive patient records and scan history tracking
- **Image Annotation**: Interactive tools for marking and annotating ultrasound images
- **Multi-Image Upload**: Batch processing of multiple ultrasound images
- **Real-time Analytics**: Dashboard with key performance metrics and insights
- **Risk Assessment**: Automated risk level detection and recommendations
- **Printable Reports**: Generate professional medical reports
- **Audit Logging**: Complete activity tracking for compliance
- **Role-Based Access**: Separate access levels for administrators and clinicians
- **Help System**: Integrated guidance and documentation

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```sh
git clone 
cd SmartScan
```

2. Install dependencies:
```sh
npm install
```

3. Start the development server:
```sh
npm run dev
```

The application will be available at `http://localhost:8080`

### Build for Production

```sh
npm run build
```

The production-ready files will be in the `dist` directory.

## 🛠️ Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: React Query
- **Routing**: React Router
- **Charts**: Recharts
- **Form Handling**: React Hook Form + Zod

## 📁 Project Structure

```
SmartScan/
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── Dashboard.tsx
│   │   ├── AuthPanel.tsx
│   │   ├── PatientManager.tsx
│   │   └── ...
│   ├── models/           # TypeScript interfaces and types
│   ├── lib/              # Utility functions
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Page components
│   └── assets/           # Static assets
├── public/               # Public static files
└── ...
```

## 👥 Default User Credentials

For testing purposes, the following default users are available:

- **Administrator**
  - Username: `admin`
  - Password: `admin123`

- **Clinician**
  - Username: `clinician`
  - Password: `clinician123`

> ⚠️ **Important**: Change these credentials in production!

## 🎨 Customization

### Theming

The application uses CSS variables for theming. You can customize colors in `src/index.css`:

```css
:root {
  --primary: ...
  --secondary: ...
  /* etc */
}
```

### Configuration

Update configuration in `tailwind.config.ts` and `vite.config.ts` as needed.

## 📊 Features in Detail

### Ultrasound Analysis
Upload ultrasound images for AI-powered analysis including:
- Fetal position detection
- Gestational age estimation
- BPD (Biparietal Diameter) measurements
- Comprehensive measurements (HC, AC, FL)
- Risk level assessment

### Patient Management
- Create and manage patient records
- Track scan history per patient
- Associate scans with patient IDs
- View historical data

### Analytics Dashboard
- Real-time statistics
- Scan volume tracking
- Risk case monitoring
- Performance metrics

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Development Team

Developed by KALEMA ROGERS and contributors.

## 📧 Support

For support, please open an issue in the GitHub repository or contact the development team.

## 🙏 Acknowledgments

- Built with modern web technologies
- UI components from shadcn/ui
- Icons from Lucide React

---

**Made with ❤️ for improving maternal healthcare worldwide**
