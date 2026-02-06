"use client";

import { useState, useEffect } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';

import { useLanguage } from '@/context/LanguageContext';

export function InterestRadar() {
    const [isClient, setIsClient] = useState(false);
    const { dict } = useLanguage();

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsClient(true);
    }, []);

    const data = [
        { subject: dict.interest.subjects.technology, A: 120, B: 110, C: 60, fullMark: 150 },
        { subject: dict.interest.subjects.fashion, A: 98, B: 130, C: 60, fullMark: 150 },
        { subject: dict.interest.subjects.cosmetics, A: 86, B: 130, C: 90, fullMark: 150 },
        { subject: dict.interest.subjects.watches, A: 99, B: 100, C: 121, fullMark: 150 },
        { subject: dict.interest.subjects.others, A: 85, B: 90, C: 50, fullMark: 150 },
        { subject: dict.interest.subjects.memes, A: 65, B: 85, C: 50, fullMark: 150 },
        { subject: dict.interest.subjects.cars, A: 65, B: 85, C: 100, fullMark: 150 },
    ];

    if (!isClient) return <div className="bg-white rounded-2xl p-6 shadow-sm h-full flex flex-col items-center justify-center">{dict.common.loading}</div>;

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm h-full flex flex-col">
            <h3 className="font-semibold text-text-primary mb-2">{dict.interest.title}</h3>

            <div className="flex-1 min-h-[250px] relative -ml-6">
                <ResponsiveContainer width="100%" height="100%" minWidth={10} minHeight={10}>
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                        <PolarGrid gridType="polygon" stroke="#E5E7EB" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />

                        <Radar name="Tiktok" dataKey="A" stroke="#FBBF24" fill="#FBBF24" fillOpacity={0} strokeWidth={2} />
                        <Radar name="Twitter" dataKey="B" stroke="#10B981" fill="#10B981" fillOpacity={0} strokeWidth={2} />
                        <Radar name="Facebook" dataKey="C" stroke="#2563EB" fill="#2563EB" fillOpacity={0} strokeWidth={2} />

                        <Legend
                            iconType="plainline"
                            align="center"
                            verticalAlign="bottom"
                            wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
