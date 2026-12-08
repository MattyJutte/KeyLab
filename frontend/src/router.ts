import {createRouter} from 'sv-router'
import Homepage from '@/Pages/HomePage.svelte'
import ScoreboardPage from '@/Pages/ScoreboardPage.svelte';

const router = {
    '/': Homepage,
    '/scoreboard': ScoreboardPage
}

createRouter(router);