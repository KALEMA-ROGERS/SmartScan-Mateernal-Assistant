import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Settings, Monitor, Bell, Shield, Database, Download, Printer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SettingsPanelProps {
  onClose: () => void;
}

export const SettingsPanel = ({ onClose }: SettingsPanelProps) => {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    theme: "medical",
    language: "en",
    autoSave: true,
    notifications: true,
    highRiskAlerts: true,
    confidenceThreshold: [85],
    measurementUnits: "metric",
    reportFormat: "detailed",
    dataRetention: "30days",
    autoBackup: true,
    printWatermark: true,
    anonymizeExports: false
  });

  const saveSettings = () => {
    // In a real app, this would save to backend/localStorage
    localStorage.setItem('smartscan-settings', JSON.stringify(settings));
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully.",
    });
    onClose();
  };

  const resetSettings = () => {
    setSettings({
      theme: "medical",
      language: "en",
      autoSave: true,
      notifications: true,
      highRiskAlerts: true,
      confidenceThreshold: [85],
      measurementUnits: "metric",
      reportFormat: "detailed",
      dataRetention: "30days",
      autoBackup: true,
      printWatermark: true,
      anonymizeExports: false
    });
    toast({
      title: "Settings Reset",
      description: "All settings have been restored to defaults.",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
  <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border/50 shadow-medical rounded-xl">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Application Settings
            <Badge variant="secondary">v2.1.0</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Display Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Monitor className="h-4 w-4" />
              <h3 className="font-semibold">Display & Interface</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Theme</label>
                <Select value={settings.theme} onValueChange={(value) => setSettings({...settings, theme: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="medical">Medical Professional</SelectItem>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Language</label>
                <Select value={settings.language} onValueChange={(value) => setSettings({...settings, language: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                    <SelectItem value="pt">Português</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Separator />

          {/* Analysis Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <h3 className="font-semibold">Analysis & Alerts</h3>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-sm font-medium">High-Risk Alerts</label>
                <p className="text-xs text-muted-foreground">Show immediate alerts for high-risk cases</p>
              </div>
              <Switch 
                checked={settings.highRiskAlerts} 
                onCheckedChange={(checked) => setSettings({...settings, highRiskAlerts: checked})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Confidence Threshold: {settings.confidenceThreshold[0]}%
              </label>
              <Slider
                value={settings.confidenceThreshold}
                onValueChange={(value) => setSettings({...settings, confidenceThreshold: value})}
                max={100}
                min={50}
                step={5}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Minimum confidence level for displaying analysis results
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Measurement Units</label>
                <Select value={settings.measurementUnits} onValueChange={(value) => setSettings({...settings, measurementUnits: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="metric">Metric (cm, mm)</SelectItem>
                    <SelectItem value="imperial">Imperial (in, ft)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Report Format</label>
                <Select value={settings.reportFormat} onValueChange={(value) => setSettings({...settings, reportFormat: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                    <SelectItem value="minimal">Minimal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Separator />

          {/* Data & Privacy */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4" />
              <h3 className="font-semibold">Data & Privacy</h3>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-sm font-medium">Auto-Save</label>
                <p className="text-xs text-muted-foreground">Automatically save analysis results</p>
              </div>
              <Switch 
                checked={settings.autoSave} 
                onCheckedChange={(checked) => setSettings({...settings, autoSave: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-sm font-medium">Auto-Backup</label>
                <p className="text-xs text-muted-foreground">Backup data to secure cloud storage</p>
              </div>
              <Switch 
                checked={settings.autoBackup} 
                onCheckedChange={(checked) => setSettings({...settings, autoBackup: checked})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Data Retention</label>
              <Select value={settings.dataRetention} onValueChange={(value) => setSettings({...settings, dataRetention: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">7 Days</SelectItem>
                  <SelectItem value="30days">30 Days</SelectItem>
                  <SelectItem value="90days">90 Days</SelectItem>
                  <SelectItem value="1year">1 Year</SelectItem>
                  <SelectItem value="permanent">Permanent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Export Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              <h3 className="font-semibold">Export & Printing</h3>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-sm font-medium">Print Watermark</label>
                <p className="text-xs text-muted-foreground">Add watermark to printed reports</p>
              </div>
              <Switch 
                checked={settings.printWatermark} 
                onCheckedChange={(checked) => setSettings({...settings, printWatermark: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-sm font-medium">Anonymize Exports</label>
                <p className="text-xs text-muted-foreground">Remove patient identifiers from exports</p>
              </div>
              <Switch 
                checked={settings.anonymizeExports} 
                onCheckedChange={(checked) => setSettings({...settings, anonymizeExports: checked})}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4 border-t">
            <Button variant="medical" onClick={saveSettings} className="flex-1">
              Save Settings
            </Button>
            <Button variant="outline" onClick={resetSettings}>
              Reset to Defaults
            </Button>
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};