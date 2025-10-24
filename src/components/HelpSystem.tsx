import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  HelpCircle, 
  Search, 
  BookOpen, 
  Video, 
  MessageCircle, 
  FileText,
  Monitor,
  Upload,
  BarChart3,
  Settings,
  Printer,
  Shield
} from "lucide-react";

interface HelpSystemProps {
  onClose: () => void;
}

export const HelpSystem = ({ onClose }: HelpSystemProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const tutorials = [
    {
      id: "getting-started",
      title: "Getting Started with SmartScan",
      description: "Learn the basics of using the ultrasound analysis system",
      duration: "5 min",
      category: "basics",
      icon: Monitor
    },
    {
      id: "image-upload",
      title: "Uploading Ultrasound Images",
      description: "How to properly upload and prepare images for analysis",
      duration: "3 min",
      category: "basics",
      icon: Upload
    },
    {
      id: "interpreting-results",
      title: "Understanding Analysis Results",
      description: "How to read and interpret the AI analysis results",
      duration: "8 min",
      category: "analysis",
      icon: BarChart3
    },
    {
      id: "risk-assessment",
      title: "Risk Assessment Guidelines",
      description: "Understanding risk levels and recommendations",
      duration: "6 min",
      category: "analysis",
      icon: Shield
    }
  ];

  const faqs = [
    {
      question: "How accurate is the AI analysis?",
  answer: "Our AI system is validated on a large dataset from certified medical facilities and is designed to provide high accuracy in fetal position detection and gestational age estimation. For specific performance metrics, please consult the latest clinical validation report or contact support.",
      category: "accuracy"
    },
    {
      question: "What image formats are supported?",
      answer: "SmartScan supports JPEG, PNG, and DICOM formats. For best results, use high-resolution images (minimum 800x600 pixels) with clear fetal structures visible.",
      category: "technical"
    },
    {
      question: "How should I handle high-risk alerts?",
      answer: "High-risk alerts require immediate attention. Always consult with a qualified obstetrician for proper medical evaluation and follow-up care. The system is a diagnostic aid, not a replacement for professional medical judgment.",
      category: "medical"
    },
    {
      question: "Can I export or print the analysis results?",
      answer: "Yes, you can export results as PDF reports or print them directly. Results include all measurements, risk assessments, and recommendations in a professional format suitable for medical records.",
      category: "workflow"
    },
    {
      question: "Is patient data secure?",
      answer: "Yes, all data is encrypted in transit and at rest. We comply with HIPAA regulations and medical data privacy standards. Patient information is never shared without explicit consent.",
      category: "privacy"
    },
    {
      question: "What are the system requirements?",
      answer: "SmartScan works on any modern web browser (Chrome, Firefox, Safari, Edge). For optimal performance, we recommend 8GB RAM and a stable internet connection.",
      category: "technical"
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
  <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card border border-border/50 shadow-medical rounded-xl">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Help & Support
            <Badge variant="secondary">24/7 Support</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="tutorials" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="tutorials" className="flex items-center gap-2">
                <Video className="h-4 w-4" />
                Tutorials
              </TabsTrigger>
              <TabsTrigger value="faq" className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                FAQ
              </TabsTrigger>
              <TabsTrigger value="guides" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Guides
              </TabsTrigger>
              <TabsTrigger value="contact" className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Contact
              </TabsTrigger>
            </TabsList>

            <TabsContent value="tutorials" className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tutorials..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="grid gap-4">
                {tutorials.map((tutorial) => {
                  const IconComponent = tutorial.icon;
                  return (
                    <Card key={tutorial.id} className="bg-card border border-border/50 shadow-medical hover:shadow-elevated transition-all rounded-xl cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="p-2 bg-medical-primary/10 rounded-lg">
                            <IconComponent className="h-6 w-6 text-medical-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{tutorial.title}</h3>
                              <Badge variant="outline">{tutorial.duration}</Badge>
                              <Badge variant="secondary">{tutorial.category}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              {tutorial.description}
                            </p>
                            <Button size="sm" variant="medical">
                              Start Tutorial
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="faq" className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search frequently asked questions..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <Accordion type="single" collapsible className="w-full">
                {filteredFaqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      <div className="flex items-center gap-2">
                        <span>{faq.question}</span>
                        <Badge variant="outline">{faq.category}</Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>

            <TabsContent value="guides" className="space-y-4">
              <div className="grid gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Quick Reference Guides
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid gap-2">
                      <Button variant="ghost" className="justify-start">
                        <Printer className="h-4 w-4 mr-2" />
                        Measurement Standards Reference
                      </Button>
                      <Button variant="ghost" className="justify-start">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Risk Assessment Guidelines
                      </Button>
                      <Button variant="ghost" className="justify-start">
                        <Settings className="h-4 w-4 mr-2" />
                        System Configuration
                      </Button>
                      <Button variant="ghost" className="justify-start">
                        <Shield className="h-4 w-4 mr-2" />
                        Privacy & Security Policies
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="contact" className="space-y-4">
              <div className="grid gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Support</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-3">
                      <div className="flex items-center gap-3 p-3 border rounded-lg">
                        <MessageCircle className="h-5 w-5 text-medical-primary" />
                        <div>
                          <p className="font-medium">Live Chat</p>
                          <p className="text-sm text-muted-foreground">Available 24/7</p>
                        </div>
                        <Button size="sm" variant="medical" className="ml-auto">
                          Start Chat
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 border rounded-lg">
                        <HelpCircle className="h-5 w-5 text-medical-primary" />
                        <div>
                          <p className="font-medium">Technical Support</p>
                          <p className="text-sm text-muted-foreground">support@smartscan.medical</p>
                        </div>
                        <Button size="sm" variant="outline" className="ml-auto">
                          Email
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 border rounded-lg">
                        <BookOpen className="h-5 w-5 text-medical-primary" />
                        <div>
                          <p className="font-medium">Documentation</p>
                          <p className="text-sm text-muted-foreground">Complete API & User docs</p>
                        </div>
                        <Button size="sm" variant="outline" className="ml-auto">
                          View Docs
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end pt-4 border-t">
            <Button variant="ghost" onClick={onClose}>
              Close
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};