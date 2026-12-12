<script>
    import * as d3 from 'd3';
    import * as Plot from '@observablehq/plot';
    import * as htl from 'htl';
    import { fade } from "svelte/transition";
    import { DateTime } from "luxon";
    import firstQ from '#lib/img/wi--moon-alt-first-quarter.svg';
    import fullM from '#lib/img/wi--moon-alt-full.svg';
    import newM from '#lib/img/wi--moon-alt-new.svg';
    import thirdQ from '#lib/img/wi--moon-alt-third-quarter.svg';
    import waningC1 from '#lib/img/wi--moon-alt-waning-crescent-1.svg';
    import waningC2 from '#lib/img/wi--moon-alt-waning-crescent-2.svg';
    import waningC3 from '#lib/img/wi--moon-alt-waning-crescent-3.svg';
    import waningC4 from '#lib/img/wi--moon-alt-waning-crescent-4.svg';
    import waningC5 from '#lib/img/wi--moon-alt-waning-crescent-5.svg';
    import waningC6 from '#lib/img/wi--moon-alt-waning-crescent-6.svg';
    import waningG1 from '#lib/img/wi--moon-alt-waning-gibbous-1.svg';
    import waningG2 from '#lib/img/wi--moon-alt-waning-gibbous-2.svg';
    import waningG3 from '#lib/img/wi--moon-alt-waning-gibbous-3.svg';
    import waningG4 from '#lib/img/wi--moon-alt-waning-gibbous-4.svg';
    import waningG5 from '#lib/img/wi--moon-alt-waning-gibbous-5.svg';
    import waningG6 from '#lib/img/wi--moon-alt-waning-gibbous-6.svg';
    import waxingC1 from '#lib/img/wi--moon-alt-waxing-crescent-1.svg';
    import waxingC2 from '#lib/img/wi--moon-alt-waxing-crescent-2.svg';
    import waxingC3 from '#lib/img/wi--moon-alt-waxing-crescent-3.svg';
    import waxingC4 from '#lib/img/wi--moon-alt-waxing-crescent-4.svg';
    import waxingC5 from '#lib/img/wi--moon-alt-waxing-crescent-5.svg';
    import waxingC6 from '#lib/img/wi--moon-alt-waxing-crescent-6.svg';
    import waxingG1 from '#lib/img/wi--moon-alt-waxing-gibbous-1.svg';
    import waxingG2 from '#lib/img/wi--moon-alt-waxing-gibbous-2.svg';
    import waxingG3 from '#lib/img/wi--moon-alt-waxing-gibbous-3.svg';
    import waxingG4 from '#lib/img/wi--moon-alt-waxing-gibbous-4.svg';
    import waxingG5 from '#lib/img/wi--moon-alt-waxing-gibbous-5.svg';
    import waxingG6 from '#lib/img/wi--moon-alt-waxing-gibbous-6.svg';


    const defaultStationId = '9447130';
    const stationUrl = 'https://api.tidesandcurrents.noaa.gov/mdapi/prod/webapi/stations.json';
    const tidesUrl = 'https://api.tidesandcurrents.noaa.gov/api/prod/datagetter';
    const sunMoonUrl = 'https://api.sunrisesunset.io/json';

    const illuminationToSvg = (ill, phase) => {

        if (phase === 'New Moon') {
            return newM;
        }

        if (phase === 'Full Moon') {
            return fullM;
        }

        if (phase === 'First Quarter') {
            return firstQ;
        }
        if (phase === 'Last Quarter') {
            return thirdQ;
        }

        if (phase === 'Waxing Crescent') {
            if (ill < 9)  return waxingC1;
            if (ill < 17) return waxingC2;
            if (ill < 25) return waxingC3;
            if (ill < 33) return waxingC4;
            if (ill < 41) return waxingC5;
                          return waxingC6;
        }
        if (phase === 'Waxing Gibbous') {
            if (ill < 59) return waxingG1;
            if (ill < 67) return waxingG2;
            if (ill < 75) return waxingG3;
            if (ill < 83) return waxingG4;
            if (ill < 91) return waxingG5;
                          return waxingG6;
        }
        if (phase === 'Waning Gibbous') {
            if (ill >= 91) return waningG1;
            if (ill >= 83) return waningG2;
            if (ill >= 75) return waningG3;
            if (ill >= 67) return waningG4;
            if (ill >= 59) return waningG5;
                           return waningG6;
        }
        if (phase === 'Waning Crescent') {
            if (ill >= 41) return waningC1;
            if (ill >= 33) return waningC2;
            if (ill >= 25) return waningC3;
            if (ill >= 17) return waningC4;
            if (ill >= 9)  return waningC5;
                           return waningC6;
        }

    };

    let chart = $state();
    let chartDiv = $state();
    let chartWidth = $state();
    let date = $state(DateTime.now().toFormat('yyyy-LL-dd'));
    let tidesData = $state();
    let sunData = $state();
    let moonData = $state();
    let loading = $state(false);
    let range = $state('day');
    let stationList = $state();
    let selectedStation = $state();

    $effect(() => {
        // fetch station list
        if (!stationList) {
            loading = true;
            fetch(stationUrl, { cache: "force-cache" }).then(
                r => r.json()
            ).then(j => {
                stationList = j?.stations?.map(s => ({
                    id: s.id,
                    name: s.name,
                    state: s.state,
                    lat: s.lat,
                    lon: s.lng,
                })).sort((a, b) => a.name.localeCompare(b.name)).sort((a, b) => a.state.localeCompare(b.state));
                selectedStation = stationList.find(s => (s.id === defaultStationId));
            });
        }
    });


    $effect(() => {
        // collect tides, sun, and moon data for chosen station
        if (selectedStation) {
            tidesData = undefined;
            sunData = undefined;
            moonData = undefined;
            chart = undefined;
            loading = true;

            const now = DateTime.now();
            const beginDate = DateTime.fromFormat(date, 'yyyy-LL-dd');
            let endDate;
            if (range === 'day') {
                endDate = beginDate;
            }
            else if (range === 'week') {
                endDate = beginDate.plus({ weeks: 1 });
            }
            else {
                endDate = beginDate.plus({ months: 1 });
            }

            const tidesParams = new URLSearchParams([
                ["station", selectedStation.id],
                ["begin_date", beginDate.toFormat('yyyyLLdd')],
                ["end_date", endDate.toFormat('yyyyLLdd')],
                ["product", "predictions"],
                ["datum", "MLLW"],
                ["time_zone", "lst_ldt"],
                ["interval", "h"],
                ["units", "metric"],
                ["application", "slimemold.me"],
                ["format", "json"],
            ]);

            const sunMoonParams = new URLSearchParams([
                ["lat", selectedStation.lat],
                ["lng", selectedStation.lon],
                ["date_start", beginDate.toFormat('yyyy-LL-dd')],
                ["date_end", endDate.toFormat('yyyy-LL-dd')],
                ["time_format", 24]
            ]);

            const promises = [
                fetch(`${tidesUrl}?${tidesParams}`, { cache: "force-cache" }).then(
                    r => r.json()
                ).then(j => {
                    tidesData = j?.predictions?.map(d => ({
                        t: DateTime.fromFormat(d.t, 'yyyy-LL-dd HH:mm').toJSDate(),
                        v: +d.v,
                    }))
                }),
                fetch(`${sunMoonUrl}?${sunMoonParams}`, { cache: "force-cache" }).then(
                    r => r.json()
                ).then(j => {
                    const sr = [];
                    const ss = [];
                    const mr = [];
                    const ms = [];
                    const mp = [];
                    const mi = [];
                    j?.results?.forEach(d => {
                        if (d.sunrise) {
                            sr.push(DateTime.fromFormat(`${d.date} ${d.sunrise}`, 'yyyy-LL-dd HH:mm:ss'));
                        }
                        if (d.sunset) {
                            ss.push(DateTime.fromFormat(`${d.date} ${d.sunset}`, 'yyyy-LL-dd HH:mm:ss'));
                        }
                        if (d.moonrise) {
                            mr.push(DateTime.fromFormat(`${d.date} ${d.moonrise}`, 'yyyy-LL-dd HH:mm:ss'));
                        }
                        if (d.moonset) {
                            ms.push(DateTime.fromFormat(`${d.date} ${d.moonset}`, 'yyyy-LL-dd HH:mm:ss'));
                        }
                        mp.push(d.moon_phase);
                        mi.push(d.moon_illumination);
                    });

                    if ((sr.length === 0) && (ss.length === 0)) {
                        // nothing to do
                    }
                    else if ((sr.length === 0) || (sr[0] > ss[0])) {
                        // set first sunrise to begin
                        sr.unshift(beginDate.startOf('day'));
                    }
                    else if ((ss.length === 0) || (ss.at(-1) < sr.at(-1))) {
                        // set last sunset to end
                        ss.push(endDate.endOf('day'));
                    }
                    if (sr.length !== ss.length) {
                        // set last sunset to end even if we had to add a sunrise to beginning
                        ss.push(endDate.endOf('day'));
                    }

                    if ((mr.length === 0) && (ms.length === 0)) {
                        // nothing to do
                    }
                    else if ((mr.length === 0) || (mr[0] > ms[0])) {
                        // set first moonrise to begin
                        mr.unshift(beginDate.startOf('day'));
                        mp.unshift(mp[0]);
                        mi.unshift(mi[0]);
                    }
                    else if ((ms.length === 0) || (ms.at(-1) < mr.at(-1))) {
                        // set last moonset to end
                        ms.push(endDate.endOf('day'));
                        mp.push(mp.at(-1));
                        mi.push(mi.at(-1));
                    }
                    if ((mr.length !== ms.length)) {
                        // set last moonset to end even if we had to add a moonrise to beginning
                        ms.push(endDate.endOf('day'));
                        mp.push(mp.at(-1));
                        mi.push(mi.at(-1));
                    }

                    sunData = sr.map((_, i) => ({
                        sunrise: sr[i].toJSDate(),
                        sunset: ss[i].toJSDate(),
                    }));
                    moonData = mr.map((_, i) => ({
                        moonrise: mr[i].toJSDate(),
                        moonset: ms[i].toJSDate(),
                        phase: mp[i],
                        illumination: mi[i],
                    }));
                })
            ];
            
            Promise.all(promises).finally(() => {
                loading = false;
            });
        }
    });

    $effect(() => {
        // prepare chart
        if (tidesData && (tidesData.length > 0) && sunData && moonData && chartWidth) {
            const now = DateTime.now();
            const beginDate = DateTime.fromFormat(date, 'yyyy-LL-dd');
            let endDate;
            if (range === 'day') {
                endDate = beginDate;
            }
            else if (range === 'week') {
                endDate = beginDate.plus({ weeks: 1 });
            }
            else {
                endDate = beginDate.plus({ months: 1 });
            }
            // find min and max tides so we can plot sun/moon rectangles
            let minY, maxY;
            tidesData.forEach(d => {
                if (!minY || (minY > d.v)) minY = d.v;
                if (!maxY || (maxY < d.v)) maxY = d.v;
            });
            chart = Plot.plot({
                width: chartWidth,
                height: 300,
                x: { type: 'time', label: 'time', domain: [beginDate.startOf('day').toJSDate(), endDate.endOf('day').toJSDate()] },
                y: { label: 'height'},
                marks: [
                    () => htl.svg`<defs>
                        <linearGradient id="sunGradient">
                            <stop offset="0%" stop-color="#E38D0800" />
                            <stop offset="25%" stop-color="#E38D08ff" />
                            <stop offset="75%" stop-color="#E38D08ff" />
                            <stop offset="100%" stop-color="#E38D0800" />
                        </linearGradient>
                    </defs>`,
                    () => htl.svg`<defs>
                        <linearGradient id="moonGradient">
                            <stop offset="0%" stop-color="#2D65A300" />
                            <stop offset="25%" stop-color="#2D65A3ff" />
                            <stop offset="75%" stop-color="#2D65A3ff" />
                            <stop offset="100%" stop-color="#2D65A300" />
                        </linearGradient>
                    </defs>`,
                    Plot.rect(sunData, {
                        x1: 'sunrise',
                        x2: 'sunset',
                        y1: (minY + maxY) / 2,
                        y2: maxY,
                        fill: 'url(#sunGradient)',
                    }),
                    Plot.rect(moonData, {
                        x1: 'moonrise',
                        x2: 'moonset',
                        y1: minY,
                        y2: (minY + maxY) / 2,
                        fill: 'url(#moonGradient)',
                    }),
                    Plot.axisX({
                        color: "#059669",
                        label: 'Station Local Time',
                        labelAnchor: 'center',
                        labelArrow: 'none',
                        type: 'time',
                    }),
                    Plot.axisY({
                        color: "#059669",
                        label: 'MLLW Height (m)',
                        labelArrow: 'none',
                    }),
                    ((now >= beginDate.startOf('day')) && (now <= endDate.endOf('day')))
                        ? Plot.ruleX([DateTime.now().toJSDate()], { stroke: "#059669", strokeDasharray: '0.75,2' })
                        : undefined,
                    Plot.ruleY([0], { stroke: "#059669" }),
                    Plot.image(moonData, {
                        x: d => (
                            DateTime.fromJSDate(d.moonrise).plus({
                                minutes: DateTime.fromJSDate(d.moonset).diff(DateTime.fromJSDate(d.moonrise), 'minutes').toObject().minutes / 2
                            })
                        ),
                        y: (minY + (minY + maxY) / 2) / 2,
                        r: range === 'month' ? 8 : 18,
                        src: d => illuminationToSvg(d.illumination, d.phase),
                    }),
                    Plot.lineY(tidesData, {
                        x: 't',
                        y: 'v',
                        stroke: "#18ea1c",
                    }),
                    Plot.ruleX(tidesData, Plot.pointerX({ x: 't', stroke: '#E35408' })),
                    Plot.tip(tidesData, Plot.pointerX({ x: 't', y: 'v', fill: 'black', format: {
                        x: d => DateTime.fromJSDate(d).toLocaleString(DateTime.DATETIME_MED_WITH_WEEKDAY),
                        y: d => `${d} m`,
                    }}))
                ]
            })
        }
    })

    $effect(() => {
        // render chart
        chartDiv?.firstChild?.remove();
        if (chart) {
            chartDiv?.append(chart);
        }
    });

</script>

<div class="flex flex-col gap-4">

    <div class=" flex flex-col md:flex-row gap-4">

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">Station:</span>
            <select
                class="text-slime text-sm border border-slime rounded-md p-1 w-32" 
                bind:value={selectedStation}
            >
                <option value={undefined}></option>
                {#each stationList as s}
                    <option
                        value={s}
                    >
                        {s.name} ({s.state})
                    </option>
                {/each}
            </select>
        </div>

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">Start:</span>
            <input
                class="text-slime text-sm border border-slime rounded-md p-1 cursor-pointer"
                type="date"
                bind:value={date}
            />
        </div>

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">Range:</span>
            {#each [
                ['day', 'icon-[system-uicons--calendar-day]'],
                ['week', 'icon-[system-uicons--calendar-week]'],
                ['month', 'icon-[system-uicons--calendar-month]']
            ] as [text, icon]}
                <button
                    class="
                        text-xs px-1.5 pt-px pb-0.5 rounded border
                        flex flex-row items-center gap-1 cursor-pointer transition-all z-20
                        hover:outline-2 hover:outline-emerald-500/75 hover:outline-offset-2 hover:outline-double hover:border-emerald-500
                        active:outline-2 active:outline-emerald-400/75 active:outline-offset-3 active:outline-double active:border-emerald-400
                        active:inset-shadow-xs active:inset-shadow-white/25
                        {text===range
                            ? 'text-emerald-500 outline-1 outline-emerald-500/75 outline-offset-1 border-emerald-500'
                            : 'text-slime border-slime'
                        }
                    "
                    onclick={() => { range = text }}
                >
                    <span class="{icon} mt-px"></span> {text}
                </button>
            {/each}
        </div>

    </div>

    <div class=" flex flex-row gap-4 text-slime text-xs self-center mt-2">
        <div class="flex flex-row gap-2 items-center">
            <div class="w-4 h-0.5 bg-[#18ea1c]"></div>
            <span class="">
                Tide
            </span>
        </div>
        <div class="flex flex-row gap-2 items-center">
            <div class="w-3 h-3 bg-[#E38D08]"></div>
            <span class="">
                Sun
            </span>
        </div>
        <div class="flex flex-row gap-2 items-center">
            <div class="w-3 h-3 bg-[#2D65A3]"></div>
            <span class="">
                Moon
            </span>
        </div>
    </div>

    <div
        class="w-full flex flex-col items-center gap-4"
    >
        {#if loading}
            <span class="text-slime text-5xl mt-6 icon-[eos-icons--three-dots-loading]"></span>
        {/if}
        <div bind:clientWidth={chartWidth} bind:this={chartDiv} role="img" class="w-full"></div>
    </div>

</div>