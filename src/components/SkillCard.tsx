type SkillCard = {
    name: string;
    level: number;
};

export default function SkillCard({ name, level }: SkillCard) {
    return (
        <div className="w-full">
            <div className="flex justify-between mb-1">
                <span>{name}</span>
                <span>{level}%</span>
            </div>

            <div className="w-full bg-gray-800 rounded-full h-3">
                <div
                    className="bg-white h-3 rounded-full transition-all duration-500"
                    style={{ width: `${level}%` }}
                />
            </div>
        </div>
    )
}