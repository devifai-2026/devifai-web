import AnimatedCounter from "@/components/shared/animated-counter";

export function StatsSection() {
    const stats = [
    { value: 50, label: "Projects Completed" },
    { value: 30, label: "Clients Served" },
    { value: 20, label: "Team Members" },
    { value: 3, label: "Years of Experience" },
  ];
  return (
    <div className="bg-secondary/50">
        <div className="container py-16">
             <div className="grid grid-cols-2 gap-8 rounded-xl bg-card p-8 lg:grid-cols-4">
                {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                    <p className="font-headline text-4xl font-bold text-primary md:text-5xl">
                    <AnimatedCounter to={stat.value} />+
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
                ))}
            </div>
        </div>
    </div>
  )
}
