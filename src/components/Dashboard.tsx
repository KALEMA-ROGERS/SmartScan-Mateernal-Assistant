import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Upload, Camera, Activity, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { UltrasoundAnalysis } from "./UltrasoundAnalysis";
import { ResultsDisplay } from "./ResultsDisplay";
import { MultiImageUpload } from "./MultiImageUpload";
import { SettingsPanel } from "./SettingsPanel";
import { HelpSystem } from "./HelpSystem";
import { PrintableReport } from "./PrintableReport";
import { PatientManager } from "./PatientManager";
import { Patient } from "../models/patient";
import { ImageAnnotator } from "./ImageAnnotator";
import { AnalyticsDashboard } from "./AnalyticsDashboard";
import { AuthPanel } from "./AuthPanel";
import { User } from "../models/user";
import { useAuditLog } from "../lib/auditLog";
import { useToast } from "@/hooks/use-toast";

export interface AnalysisResult {
  id: string;
  fetalPosition: 'vertex' | 'breech' | 'transverse';
  gestationalAge: number;
  bpdMeasurement: number;
  confidence: number;
  riskLevel: 'low' | 'moderate' | 'high';
  recommendations: string[];
  timestamp: Date;
  measurements: {
    bpd: number;
    hc: number;
    ac: number;
    fl: number;
  };
}

export const Dashboard = () => {
  const { toast } = useToast();
  const printRef = useRef<HTMLDivElement>(null);
  const [currentView, setCurrentView] = useState<'upload' | 'analysis' | 'results' | 'multi-upload'>('upload');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [recentScans, setRecentScans] = useState<any[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null);
  const [pendingImageName, setPendingImageName] = useState<string | null>(null);
  const [pendingPatient, setPendingPatient] = useState<string>("");
  const [showAnnotator, setShowAnnotator] = useState(false);
  const [pendingAnnotation, setPendingAnnotation] = useState<string | null>(null);
  const [pendingNotes, setPendingNotes] = useState<string>("");

  const handleAnalysisComplete = (result: AnalysisResult) => {
    // Add id and measurements to the result
    const enhancedResult = {
      ...result,
      id: `SCAN-${Date.now()}`,
      measurements: {
        bpd: result.bpdMeasurement,
        hc: 320,
        ac: 280,
        fl: 65
      }
    };
    setAnalysisResult(enhancedResult);
    setCurrentView('results');
  };

  const handleNewScan = () => {
    setCurrentView('upload');
    setAnalysisResult(null);
  };

  const handleMultiImageSelected = (images: any[]) => {
    if (images.length > 0) {
      toast({
        title: "Images Uploaded",
        description: `${images.length} images ready for batch analysis`,
      });
    }
  };

  const handlePrint = () => {
    if (printRef.current) {
      const printContent = printRef.current.innerHTML;
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>SmartScan Analysis Report</title>
              <style>
                body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
                @media print { body { margin: 0; padding: 0; } }
              </style>
            </head>
            <body>${printContent}</body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  const handleExport = () => {
    if (analysisResult) {
      const data = JSON.stringify(analysisResult, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `smartscan-analysis-${analysisResult.id}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Analysis Exported",
        description: "Analysis data has been downloaded successfully",
      });
    }
  };

  // TODO: Replace with real data from backend/API
  const stats = [
    { title: "Scans Today", value: analysisResult ? "1" : "-", icon: Activity, change: analysisResult ? "+1" : "-" },
    { title: "High Risk Cases", value: analysisResult && analysisResult.riskLevel === 'high' ? "1" : "-", icon: AlertTriangle, change: analysisResult && analysisResult.riskLevel === 'high' ? "+1" : "-" },
    { title: "Avg. Accuracy", value: analysisResult ? `${analysisResult.confidence || '-'}%` : "-", icon: CheckCircle, change: analysisResult ? "+0.1%" : "-" },
    { title: "Processing Time", value: "-", icon: Clock, change: "-" },
  ];

  if (!user) {
    return <AuthPanel onLogin={u => {
      setUser(u);
      // Log login
      useAuditLog(u, "login");
    }} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-medical">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">SmartScan</h1>
                <p className="text-sm text-muted-foreground">Maternal Assistant</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                System Online
              </Badge>
              <span className="text-xs text-muted-foreground">{user.role.toUpperCase()}</span>
              <Button variant="outline" onClick={() => {
                useAuditLog(user, "logout");
                setUser(null);
              }}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Analytics Dashboard */}
        <AnalyticsDashboard scans={recentScans} />
        {/* Patient Management (only for clinicians/admins) */}
        {(user.role === 'admin' || user.role === 'clinician') && <PatientManager onSelectPatient={setSelectedPatient} />}
        {selectedPatient && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Scan History for {selectedPatient.name}</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedPatient.scans.length === 0 ? (
                <div className="text-muted-foreground">No scans for this patient yet.</div>
              ) : (
                <ul className="divide-y">
                  {selectedPatient.scans.map(scan => (
                    <li key={scan.id} className="py-2 flex items-center justify-between">
                      <span>{scan.date} - {scan.imageName}</span>
                      <Button size="sm" variant="outline">View Result</Button>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        )}
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card border border-border/50 shadow-medical hover:shadow-elevated transition-all rounded-xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-success">
                  {stat.change !== '-' ? `${stat.change} from last hour` : ''}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Area */}
        {currentView === 'upload' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="w-5 h-5 text-primary" />
                  <span>Upload Ultrasound Image</span>
                </CardTitle>
                <CardDescription>
                  Upload an ultrasound image for AI-powered analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <MultiImageUpload
                  onImagesSelected={(images) => {
                    if (images.length > 0) {
                      setPendingImage(images[0].url);
                      setPendingImageFile(images[0].file);
                      setPendingImageName(images[0].name);
                    } else {
                      setPendingImage(null);
                      setPendingImageFile(null);
                      setPendingImageName(null);
                    }
                  }}
                  maxImages={1}
                />
                <div className={pendingImageName ? "flex flex-col items-center gap-2 mt-2" : "hidden"}>
                  <span className="font-medium text-sm">Image: {pendingImageName || "No image uploaded"}</span>
                  <input
                    type="text"
                    className="input input-bordered w-full max-w-xs mt-2"
                    placeholder="Enter Patient Number"
                    value={pendingPatient}
                    onChange={e => setPendingPatient(e.target.value)}
                  />
                  {!showAnnotator && (
                    <Button
                      variant="medical"
                      className="mt-2 w-full max-w-xs"
                      disabled={!pendingPatient || !pendingImageFile}
                      onClick={() => setShowAnnotator(true)}
                    >
                      Annotate & Add Notes
                    </Button>
                  )}
                  {showAnnotator && pendingImage && (
                    <ImageAnnotator
                      imageUrl={pendingImage}
                      onSave={(annotation, notes) => {
                        setPendingAnnotation(annotation);
                        setPendingNotes(notes);
                        setShowAnnotator(false);
                        // Save scan with annotation/notes
                        setRecentScans([
                          { id: Date.now(), patient: pendingPatient, image: pendingImage, annotation, notes },
                          ...recentScans
                        ]);
                        useAuditLog(user, `saved scan for patient ${pendingPatient}`);
                        setPendingImage(null);
                        setPendingImageFile(null);
                        setPendingImageName(null);
                        setPendingPatient("");
                        setPendingAnnotation(null);
                        setPendingNotes("");
                        setCurrentView('analysis');
                      }}
                    />
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={async () => {
                      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                        toast({ title: "Camera not supported", description: "Your device does not support camera access." });
                        return;
                      }
                      try {
                        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                        // Create a video element to capture a frame
                        const video = document.createElement('video');
                        video.srcObject = stream;
                        await video.play();
                        const canvas = document.createElement('canvas');
                        canvas.width = video.videoWidth;
                        canvas.height = video.videoHeight;
                        const ctx = canvas.getContext('2d');
                        if (ctx) ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                        stream.getTracks().forEach(track => track.stop());
                        const dataUrl = canvas.toDataURL('image/png');
                        // Convert dataUrl to File
                        const res = await fetch(dataUrl);
                        const blob = await res.blob();
                        const file = new File([blob], `camera-capture-${Date.now()}.png`, { type: 'image/png' });
                        // Simulate upload
                        setCurrentView('analysis');
                        // TODO: Pass file to analysis/upload logic
                      } catch (err) {
                        toast({ title: "Camera Error", description: "Could not access camera." });
                      }
                    }}
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Use Camera
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Scans */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle>Recent Scans</CardTitle>
                <CardDescription>Latest ultrasound analyses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentScans.length === 0 && (
                  <p className="text-muted-foreground text-sm">No scans yet. Upload and save a scan to see it here.</p>
                )}
                {recentScans.map((scan) => (
                  <div key={scan.id} className="flex items-center gap-4 p-3 bg-accent/30 rounded-lg">
                    <img src={scan.image} alt="Scan" className="h-12 w-12 object-cover rounded shadow" />
                    <div>
                      <p className="font-medium text-sm">Patient #{scan.patient}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {currentView === 'analysis' && (
          <UltrasoundAnalysis onAnalysisComplete={handleAnalysisComplete} />
        )}

        {currentView === 'results' && analysisResult && (
          <ResultsDisplay result={analysisResult} onNewScan={handleNewScan} />
        )}

        {/* Alert System */}
        <div className="mt-8 space-y-4">
          <Alert className="border-warning/20 bg-warning/10">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <AlertDescription className="text-foreground font-semibold">
              High-risk case detected in Patient #1248. Immediate specialist referral recommended.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
};