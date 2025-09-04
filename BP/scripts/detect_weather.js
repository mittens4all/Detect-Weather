import { world, system } from "@minecraft/server";

// Create Scoreboard Objectives
const objWeather = world.scoreboard.getObjective("detect:weather") ?? world.scoreboard.addObjective("detect:weather");
const objId = world.scoreboard.getObjective("detect:id") ?? world.scoreboard.addObjective("detect:id");

// Create Fake Players
const total = ".Total"
const weatherMan = ".Weather.Man";

// On Player Join + player ID scores + joined tag + initialise fake player scores
world.afterEvents.playerSpawn.subscribe((event) => {
    if (!event.initialSpawn) return;
    const player = event.player;
    if (!objId.hasParticipant(player)) objId.addScore(player, 0);
    const id = objId.getScore(player);
    if (id === 0) {
        objId.addScore(total, 1);
        const totalScore = objId.getScore(total);
        objId.setScore(player, totalScore);
    }
    system.runTimeout(() => {
        if (id === 1 && !player.hasTag('detect:joined')) {
            objWeather.setScore(weatherMan, 1);
        }
        if (id >= 1 && !player.hasTag('detect:joined')) {
            player.addTag('detect:joined');
        }
    });
});

// Detect Weather
world.afterEvents.weatherChange.subscribe(({ newWeather }) => {
    if (newWeather === 'Clear') {
        objWeather.setScore(weatherMan, 1);
    }
    if (newWeather === 'Rain') {
        objWeather.setScore(weatherMan, 2);
    }
    if (newWeather === 'Thunder') {
        objWeather.setScore(weatherMan, 3);
    }
});
