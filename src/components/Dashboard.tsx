import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Upload, Camera, Activity, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { UltrasoundAnalysis } from "./UltrasoundAnalysis";
import { ResultsDisplay } from "./ResultsDisplay";
import { useState } from "react";

export interface AnalysisResult {
  fetalPosition: 'vertex' | 'breech' | 'transverse';
  gestationalAge: number;
  bpdMeasurement: number;
  confidence: number;
  riskLevel: 'low' | 'moderate' | 'high';
  recommendations: string[];
  timestamp: Date;
}

export const Dashboard = () => {
  const [currentView, setCurrentView] = useState<'upload' | 'analysis' | 'results'>('upload');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setCurrentView('results');
  };

  const handleNewScan = () => {
    setCurrentView('upload');
    setAnalysisResult(null);
  };

  const stats = [
    { title: "Scans Today", value: "24", icon: Activity, change: "+12%" },
    { title: "High Risk Cases", value: "3", icon: AlertTriangle, change: "+2 cases" },
    { title: "Avg. Accuracy", value: "94.2%", icon: CheckCircle, change: "+2.1%" },
    { title: "Processing Time", value: "2.4s", icon: Clock, change: "-0.3s" },
  ];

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
              <Button variant="outline" onClick={handleNewScan}>
                New Scan
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="border-border/50 shadow-medical hover:shadow-elevated transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-success">
                  {stat.change} from last hour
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
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Drag and drop your ultrasound image here, or click to browse
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={() => setCurrentView('analysis')}
                    className="mt-2"
                  >
                    Select Image
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" className="flex-1">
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
                {[
                  { id: 1, patient: "Patient #1247", time: "2 minutes ago", position: "Vertex", risk: "Low" },
                  { id: 2, patient: "Patient #1248", time: "15 minutes ago", position: "Breech", risk: "High" },
                  { id: 3, patient: "Patient #1249", time: "32 minutes ago", position: "Vertex", risk: "Low" },
                ].map((scan) => (
                  <div key={scan.id} className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{scan.patient}</p>
                      <p className="text-xs text-muted-foreground">{scan.time}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={scan.risk === 'High' ? 'destructive' : 'secondary'} className="text-xs">
                        {scan.position}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{scan.risk} Risk</p>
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
          <Alert className="border-warning/20 bg-warning/5">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <AlertDescription className="text-warning-foreground">
              High-risk case detected in Patient #1248. Immediate specialist referral recommended.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
};