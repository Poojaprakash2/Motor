import { Activity, Thermometer, Zap, Gauge, ShieldCheck, Mic, Settings } from "lucide-react";
import MetricCard from "@/components/dashboard/MetricCard";
import HealthPrediction from "@/components/dashboard/HealthPrediction";
import SensorChart from "@/components/dashboard/SensorChart";
import ActivityMonitor from "@/components/dashboard/ActivityMonitor";
import {
  temperatureData,
  currentData,
  voltageData,
  rpmData,
  sensorActivities,
  sensorMetrics,
} from "@/lib/sensorData";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased p-4 md:p-6 lg:p-10">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            AI Motor Health Monitoring Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            System ID: ESP32-MT-04 • Blynk IoT • Location: Sector 7G
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 card-industrial text-xs font-medium text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </div>
          <button className="px-4 py-2 card-industrial text-sm font-medium text-card-foreground hover:bg-secondary transition-industrial">
            Export Report
          </button>
          <button className="px-4 py-2 bg-primary rounded-[12px] text-sm font-medium text-primary-foreground shadow-md hover:opacity-90 transition-industrial">
            <Settings size={14} className="inline mr-1.5 -mt-0.5" />
            System Config
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* Sensor Metric Cards */}
        <div className="col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <MetricCard label="Motor RPM" icon={Activity} {...sensorMetrics.rpm} />
          <MetricCard label="Temperature" icon={Thermometer} {...sensorMetrics.temperature} />
          <MetricCard label="Current" icon={Zap} {...sensorMetrics.current} />
          <MetricCard label="Voltage" icon={Gauge} {...sensorMetrics.voltage} />
          <MetricCard label="Sound Level" icon={Mic} {...sensorMetrics.sound} />
          <MetricCard label="Proximity" icon={ShieldCheck} {...sensorMetrics.proximity} />
        </div>

        {/* Health Prediction Panel */}
        <div className="col-span-12 lg:col-span-4">
          <HealthPrediction status="Healthy" failureProbability={0.4} />
        </div>

        {/* Charts */}
        <div className="col-span-12 lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <SensorChart title="Temperature (°C)" data={temperatureData} color="hsl(221, 83%, 53%)" unit="°C" />
          <SensorChart title="Current Consumption (A)" data={currentData} color="hsl(38, 92%, 50%)" unit="A" />
          <SensorChart title="Voltage (V)" data={voltageData} color="hsl(142, 71%, 45%)" unit="V" />
          <SensorChart title="Motor RPM" data={rpmData} color="hsl(0, 84%, 60%)" unit="" />
        </div>

        {/* Activity Monitor */}
        <div className="col-span-12 lg:col-span-3">
          <ActivityMonitor sensors={sensorActivities} />
        </div>
      </div>
    </div>
  );
};

export default Index;
