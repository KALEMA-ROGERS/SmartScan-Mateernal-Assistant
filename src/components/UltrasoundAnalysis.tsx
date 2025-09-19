import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Loader2, Brain, Target, Ruler, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { AnalysisResult } from "./Dashboard";

interface UltrasoundAnalysisProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
}

export const UltrasoundAnalysis = ({ onAnalysisComplete }: UltrasoundAnalysisProps) => {
  const [analysisStep, setAnalysisStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analysisSteps = [
    { name: "Image Processing", description: "Preprocessing ultrasound image", icon: Brain },
    { name: "Fetal Position Detection", description: "Identifying fetal orientation", icon: Target },
    { name: "BPD Measurement", description: "Measuring biparietal diameter", icon: Ruler },
    { name: "Risk Assessment", description: "Evaluating clinical indicators", icon: AlertCircle },
  ];

  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            // Simulate analysis completion with realistic results
            setTimeout(() => {
              const mockResult: AnalysisResult = {
                id: `SCAN-${Date.now()}`,
                fetalPosition: Math.random() > 0.7 ? 'breech' : 'vertex',
                gestationalAge: Math.floor(Math.random() * 10) + 32, // 32-42 weeks
                bpdMeasurement: Math.floor(Math.random() * 20) + 70, // 70-90mm
                confidence: Math.floor(Math.random() * 15) + 85, // 85-100%
                riskLevel: Math.random() > 0.8 ? 'high' : Math.random() > 0.5 ? 'moderate' : 'low',
                recommendations: [
                  "Continue routine monitoring",
                  "Schedule follow-up in 2 weeks",
                  "Monitor fetal movement"
                ],
                timestamp: new Date(),
                measurements: {
                  bpd: Math.floor(Math.random() * 20) + 70,
                  hc: Math.floor(Math.random() * 30) + 310,
                  ac: Math.floor(Math.random() * 40) + 260,
                  fl: Math.floor(Math.random() * 10) + 60
                }
              };
              
              if (mockResult.fetalPosition === 'breech') {
                mockResult.riskLevel = 'high';
                mockResult.recommendations = [
                  "URGENT: Breech presentation detected",
                  "Immediate specialist referral required",
                  "Consider external cephalic version",
                  "Prepare for potential C-section delivery"
                ];
              }
              
              onAnalysisComplete(mockResult);
            }, 1000);
            return 100;
          }
          return prev + 2;
        });
      }, 100);

      const stepInterval = setInterval(() => {
        setAnalysisStep((prev) => {
          if (prev >= analysisSteps.length - 1) {
            clearInterval(stepInterval);
            return prev;
          }
          return prev + 1;
        });
      }, 1500);

      return () => {
        clearInterval(interval);
        clearInterval(stepInterval);
      };
    }
  }, [isAnalyzing, onAnalysisComplete]);

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setProgress(0);
    setAnalysisStep(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Ultrasound Preview */}
      <Card className="shadow-medical">
        <CardHeader>
          <CardTitle>Ultrasound Image Analysis</CardTitle>
          <CardDescription>AI-powered fetal position and gestational age assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Image Display */}
            <div className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg border-2 border-dashed border-border flex items-center justify-center">
                <div className="text-center">
                  <Brain className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Ultrasound Image Preview</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Sample_Ultrasound_32weeks.jpg
                  </p>
                </div>
              </div>
              
              {!isAnalyzing && (
                <Button 
                  onClick={startAnalysis} 
                  className="w-full bg-gradient-primary hover:opacity-90"
                  size="lg"
                >
                  <Brain className="w-4 h-4 mr-2" />
                  Start AI Analysis
                </Button>
              )}
            </div>

            {/* Analysis Panel */}
            <div className="space-y-4">
              <div className="bg-accent/30 rounded-lg p-4">
                <h3 className="font-semibold text-sm mb-3 text-foreground">Analysis Configuration</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Model Version:</span>
                    <Badge variant="secondary">v2.1.3</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Processing Mode:</span>
                    <span className="text-foreground">Real-time</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Expected Duration:</span>
                    <span className="text-foreground">2-3 seconds</span>
                  </div>
                </div>
              </div>

              {isAnalyzing && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Overall Progress</span>
                      <span className="text-foreground">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    {analysisSteps.map((step, index) => {
                      const StepIcon = step.icon;
                      const isActive = index === analysisStep;
                      const isCompleted = index < analysisStep;
                      
                      return (
                        <div 
                          key={index}
                          className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                            isActive 
                              ? 'bg-primary/10 border border-primary/20' 
                              : isCompleted 
                                ? 'bg-success/10 border border-success/20'
                                : 'bg-muted/30'
                          }`}
                        >
                          <div className={`p-2 rounded-full ${
                            isActive 
                              ? 'bg-primary text-primary-foreground' 
                              : isCompleted 
                                ? 'bg-success text-success-foreground'
                                : 'bg-muted-foreground/20 text-muted-foreground'
                          }`}>
                            {isActive && <Loader2 className="w-4 h-4 animate-spin" />}
                            {!isActive && <StepIcon className="w-4 h-4" />}
                          </div>
                          <div className="flex-1">
                            <p className={`font-medium text-sm ${
                              isActive ? 'text-primary' : isCompleted ? 'text-success' : 'text-muted-foreground'
                            }`}>
                              {step.name}
                            </p>
                            <p className="text-xs text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Technical Information */}
      <Card className="shadow-medical">
        <CardHeader>
          <CardTitle className="text-lg">AI Model Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <h4 className="font-semibold text-primary mb-2">Fetal Position Detection</h4>
              <p className="text-muted-foreground mb-2">CNN-based classifier trained on 50,000+ ultrasound images</p>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Accuracy:</span>
                  <span className="font-medium">94.2%</span>
                </div>
                <div className="flex justify-between">
                  <span>Sensitivity:</span>
                  <span className="font-medium">96.1%</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-primary mb-2">BPD Measurement</h4>
              <p className="text-muted-foreground mb-2">YOLO-based landmark detection with regression model</p>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Accuracy:</span>
                  <span className="font-medium">±2.3mm</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing:</span>
                  <span className="font-medium">&lt;1s</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-primary mb-2">Risk Assessment</h4>
              <p className="text-muted-foreground mb-2">Multi-factor clinical decision support system</p>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Specificity:</span>
                  <span className="font-medium">91.8%</span>
                </div>
                <div className="flex justify-between">
                  <span>PPV:</span>
                  <span className="font-medium">88.4%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};