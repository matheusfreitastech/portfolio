import StatCard from "./StatCard";

type Stat = {
    value: string;
    description: string;
};

const stats: Stat[] = [ 
    {
        value: "+8",
        description: "Anos de estudo",
    },
    {
        value: "+15",
        description: "Projetos concluídos",
    },
    {
        value: "3",
        description: "Áreas de especialização",
    },
    {
        value: "∞",
        description: "Vontade de aprender",
    },
];

function HeroStats() {
    return (
        <div className="mt-10 flex gap-6">

            {stats.map((stat) => (

                <StatCard
                    value={stat.value}
                    description={stat.description}
                />

            ))}

        </div>
    );
}

export default HeroStats;