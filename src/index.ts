import { App } from "@slack/bolt";
import { config } from "dotenv";

config()

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event ('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`Welcome <@${event.user}>!`)
        }
    });
    app.message(':wave:', async ({ message, say }) => {
    // Handle only newly posted messages here
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`:wave::wave::wave: hello <@${message.user}>!`);
    }
    });
    app.message('artefiction', async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`<@U0BRPJ86BJ5> ping :3`);
    }
    });
    app.message(':3', async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`:3`);
    }
    });

    app.command('/colonthree', async ({ command, ack, respond }) => {
        await ack();

        await respond({response_type: 'in_channel', text: `:3`});
        await respond({response_type: 'in_channel', text: `:3 :3 `});

        if (Math.random() < 0.1) {
            await respond({response_type: 'in_channel', text: `you just lost the game`});
        }
        if (Math.random() < 0.01) {
            await respond({response_type: 'in_channel', text: `:fish:`});
        }
        if (Math.random() < 0.1) {
            await respond({response_type: 'in_channel', text: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`});
        }
        await respond({response_type: 'in_channel', text: `:3 :3 :3 :3 :3 `});
        await respond({response_type: 'in_channel', text: `:3 :3 :3 :3 `});
        await respond({response_type: 'in_channel', text: `:3:3 :3 :3 :3 :3 :3 :3 `});
        if (Math.random() < 0.01) {
            await respond({response_type: 'in_channel', text: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`});
            await respond({response_type: 'in_channel', text: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`});
            await respond({response_type: 'in_channel', text: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`});
        }
    });

    await app.start(process.env.PORT || 3000);  
    app.logger.info('Your Slack bot is running!');
})();
