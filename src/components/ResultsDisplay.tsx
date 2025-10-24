import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { 
  CheckCircle, AlertTriangle, RotateCcw, Download, Share2, 
  Baby, Ruler, Calendar, Target, TrendingUp, FileText 
} from "lucide-react";
import { AnalysisResult } from "./Dashboard";

interface ResultsDisplayProps {
  result: AnalysisResult;
  onNewScan: () => void;
}

export const ResultsDisplay = ({ result, onNewScan }: ResultsDisplayProps) => {
  const getPositionDetails = (position: string) => {
    switch (position) {
      case 'vertex':
        return {
          label: 'Vertex (Head Down)',
          description: 'Normal presentation - baby is positioned head-down',
          color: 'success',
          icon: CheckCircle
        };
      case 'breech':
        return {
          label: 'Breech Presentation',
          description: 'Baby is positioned bottom-down or feet-first',
          color: 'destructive',
          icon: AlertTriangle
        };
      case 'transverse':
        return {
          label: 'Transverse Lie',
          description: 'Baby is positioned sideways across the uterus',
          color: 'warning',
          icon: AlertTriangle
        };
      default:
        return {
          label: 'Unknown Position',
          description: 'Unable to determine fetal position',
          color: 'secondary',
          icon: AlertTriangle
        };
    }
  };

  const getRiskDetails = (riskLevel: string) => {
    switch (riskLevel) {
      case 'low':
        return {
          label: 'Low Risk',
          description: 'Normal findings - routine monitoring recommended',
          color: 'success'
        };
      case 'moderate':
        return {
          label: 'Moderate Risk',
          description: 'Some concerns noted - increased monitoring advised',
          color: 'warning'
        };
      case 'high':
        return {
          label: 'High Risk',
          description: 'Immediate specialist referral recommended',
          color: 'destructive'
        };
      default:
        return {
          label: 'Unknown Risk',
          description: 'Risk assessment inconclusive',
          color: 'secondary'
        };
    }
  };

  const positionInfo = getPositionDetails(result.fetalPosition);
  const riskInfo = getRiskDetails(result.riskLevel);
  const PositionIcon = positionInfo.icon;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header with Alert */}
      {result.riskLevel === 'high' && (
        <Alert className="border-destructive/20 bg-destructive/5">
          <AlertTriangle className="h-4 w-4 text-destructive" />
          <AlertDescription className="text-destructive-foreground">
            <strong>HIGH RISK CASE DETECTED:</strong> Immediate specialist consultation and referral required. 
            Please contact the on-call obstetrician immediately.
          </AlertDescription>
        </Alert>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Analysis Results</h2>
          <p className="text-muted-foreground">
            Completed at {result.timestamp.toLocaleTimeString()} • Confidence: {result.confidence}%
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button onClick={onNewScan}>
            <RotateCcw className="w-4 h-4 mr-2" />
            New Scan
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Key Findings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Fetal Position */}
          <Card className="bg-card border border-border/50 shadow-medical hover:shadow-elevated transition-all rounded-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PositionIcon className={`w-5 h-5 text-${positionInfo.color}`} />
                <span>Fetal Position</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{positionInfo.label}</h3>
                    <p className="text-muted-foreground text-sm">{positionInfo.description}</p>
                  </div>
                  <Badge variant={positionInfo.color as any} className="text-sm">
                    {result.confidence}% Confidence
                  </Badge>
                </div>
                
                <div className="bg-accent/30 rounded-lg p-4">
                  <div className="aspect-video bg-muted rounded border-2 border-dashed border-border flex items-center justify-center">
                    <div className="text-center">
                      <Target className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Fetal Position Overlay</p>
                      <p className="text-xs text-muted-foreground">
                        AI-detected landmarks and orientation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Gestational Age & BPD */}
          <Card className="bg-card border border-border/50 shadow-medical hover:shadow-elevated transition-all rounded-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Gestational Age Assessment</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Estimated Gestational Age</span>
                    <span className="font-semibold text-lg">{result.gestationalAge} weeks</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">BPD Measurement</span>
                    <span className="font-semibold">{result.bpdMeasurement}mm</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Estimated Due Date</span>
                    <span className="font-semibold">
                      {new Date(Date.now() + (40 - result.gestationalAge) * 7 * 24 * 60 * 60 * 1000)
                        .toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                <div className="bg-accent/30 rounded-lg p-4">
                  <h4 className="font-semibold text-sm mb-2 flex items-center">
                    <Ruler className="w-4 h-4 mr-1 text-primary" />
                    BPD Measurement Details
                  </h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Percentile:</span>
                      <span>65th percentile</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Z-Score:</span>
                      <span>+0.8</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Growth Rate:</span>
                      <span className="text-success">Normal</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Risk Assessment & Recommendations */}
        <div className="space-y-6">
          {/* Risk Level */}
          <Card className="bg-card border border-border/50 shadow-medical hover:shadow-elevated transition-all rounded-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span>Risk Assessment</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <Badge 
                    variant={riskInfo.color as any} 
                    className="text-lg py-2 px-4 mb-2"
                  >
                    {riskInfo.label}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{riskInfo.description}</p>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Risk Factors Assessed:</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Fetal Position</span>
                      <span className={result.fetalPosition === 'vertex' ? 'text-success' : 'text-destructive'}>
                        {result.fetalPosition === 'vertex' ? 'Normal' : 'Abnormal'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Gestational Age</span>
                      <span className="text-success">Normal</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fetal Growth</span>
                      <span className="text-success">Appropriate</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="bg-card border border-border/50 shadow-medical hover:shadow-elevated transition-all rounded-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-primary" />
                <span>Clinical Recommendations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {result.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm">{recommendation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="bg-primary/5 border border-primary/20 shadow-medical hover:shadow-elevated transition-all rounded-xl">
            <CardHeader>
              <CardTitle className="text-primary">Next Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Baby className="w-4 h-4 text-primary" />
                  <span>Document findings in patient record</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <span>Schedule appropriate follow-up</span>
                </div>
                {result.riskLevel === 'high' && (
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-destructive" />
                    <span className="text-destructive font-medium">Contact specialist immediately</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};