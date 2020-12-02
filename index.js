const Discord = require('discord.js')
const bot = new Discord.Client();

const PREFIX = '';

bot.on('ready', () =>{
    console.log('!!This bot is online.');
    bot.user.setActivity('Type help in chat - For commands list');
})

 
bot.on('message', message=>{

    msg = message.content.toLowerCase();

    if (message.author.bot) return;

    mention = message.mentions.users.first();

    if (msg.startsWith ('hdsfdjhsfhjdfh')) {
        if (mention == null) {  return; }
        message.delete();
        mentionMessage = message.content.slice (14);
        mention.send(mentionMessage);
        message.channel.send("Message sent!");
    }


    let args = message.content.substring(PREFIX.length).split(" ");

    switch(args[0]){
        case 'infoGames':
            message.channel.send('> Please use: .infogames (ALL LOWERCASE) - for our current immediate news as of now.')
        break;

        case 'infoMinecraft':
            message.channel.send('> Please use: .infominecraft (ALL LOWERCASE) - for our current immediate news as of now.')
        break;

        case 'hello':
            message.channel.send('> Hello  there! How is your day going?')
        break;

        case 'hi':
            message.channel.send('> Hey there, how are ya doing? :D')
        break;

        case 'server':
            message.channel.send('> Server IP and Port for CrixCraft, IP: 145.239.4.186 and Port: 19132 (DEFAULT)')
        break;

        case 'new':
            message.channel.send('> Welcome the the community! We are proud to have you! We also hope youre having a fantastic day!')
        break;

        case 'infoRoblox':
            message.channel.send('> Please use: .inforoblox (ALL LOWERCASE) - for our current immediate news as of now.')
        break;

        case 'infoGta':
            message.channel.send('> Please use: .infogta (ALL LOWERCASE) - for our current immediate news as of now.')
        break;

        case 'infovpn':
            message.channel.send('> Current Intern at Crixs Community, Became part of the Community in summer of 2020. Created at 2020-04-13 19:57:19 UTC, Discord ID: 699347509994061935')
        break;

        case 'infoalan':
            message.channel.send('> Current Moderator at Crixs Community, Became part of the Community in spring-summer of 2020. Created at 2019-10-20 12:44:32 UTC UTC, Discord ID: 635458332139716608')
        break;

        case 'infocrashing':
            message.channel.send('> Current Admin at Crixs Community, Became part of the Community in spring-summer of 2020. Created at 2018-11-18 02:00:02 UTC, Discord ID: 513533815545659418')
        break;

        case 'infofruit':
            message.channel.send('> Current Moderator at Crixs Community, Became part of the Community in spring of 2020. Created at 2019-12-07 01:17:30 UTC, Discord ID: 652680051355156481')
        break;

        case 'infolivanz':
            message.channel.send('> Current Co-founder and one of the owners at Crixs Community, Became part of the Community in Summer of 2019. Created at 2019-07-25 21:22:59 UTC, Discord ID: 604061061020385301')
        break;

        case 'infodakie':
            message.channel.send('> Current Admin at Crixs Community, Became part of the Community in winter-spring of 2020. Created at 2019-11-02 21:56:11 UTC, Discord ID: 640308200520024084')
        break;

        case 'infogifted':
            message.channel.send('> Current Co-founder and one of the owners at Crixs Community, Became part of the Community in summer of 2019. Created at 2018-10-16 10:40:42 UTC, Discord ID: 501706044725264386')
        break;

        case 'infogalex':
            message.channel.send('> Current Supervisor at Crixs Community, Became part of the Community in summer of 2018 (One of the oldest staff member on this server) (Also one of the only people in the former Discord server in 2018). Created at 2018-01-02 07:22:39 UTC, Discord ID: 397650885594972170')
        break;
        
        case 'infonothan':
            message.channel.send('> Former Owner and retired staff at Crixs Community, Became part of the Community in summer of 2019. Created at 2019-02-25 15:56:05 UTC, Discord ID: 549620614323765249')
        break;

        case 'inforocky':
            message.channel.send('> Intern at Crixs Community, Became part of the Community in summer of 2020. Created at 2020-05-30 09:07:40 UTC, Discord ID: 716216249612501022')
        break;

        case 'infoforest':
            message.channel.send('> Co-supervisor at Crixs Community, Became part of the Community in early-summer of 2020. Created at 2020-05-11 23:22:14 UTC, Discord ID: 709545937185275914')
        break;

        case 'infomike':
            message.channel.send('> Co-founder and one of the Owners at Crixs Community, Became part of the Community in Summer 2018 (Also one of the only people in the former Discord server in 2018). Created at 2017-07-23 15:23:32 UTC, Discord ID: 338702682204274689')
        break;

        case 'inforeg':
            message.channel.send('> Supervisor at Crixs Community, Became part of the Winter-spring of 2019-2020. Created at 2018-06-17 17:44:39 UTC, Discord ID: 457963806304239658')
        break;

        case 'infojad':
            message.channel.send('> Co-supervisor at Crixs Community, Became part of the Community in Summer 2020. Created at 2019-11-20 12:41:11 UTC, Discord ID: 646691513270665227')
        break;

        case 'infocrix':
            message.channel.send('> Founder and main owner at Crixs Community, founded the Community in Summer 2018. Created at 2017-06-27 19:23:40 UTC, Discord ID: 329341031390642176')
        break;

        case 'infoalex':
            message.channel.send('> Moderator at Crixs Community, joined Summer of 2020. Created at 2019-10-21 14:55:39 UTC, Discord ID: 635853716062208011')
        break;

        case 'staff':
        const embed88 = new Discord.MessageEmbed()
        .setTitle('CRIXIEWS: Current Discord staff members')
        .setColor(0xffd700)
        .addField('Player Request for Command:', message.author.username)
        .setThumbnail(message.author.displayAvatarURL())
        .setDescription('Type any of these (You dont need to use any prefix) [MAKE SURE ALL IS LOWERCASE]: **infovpn - infoalex - infoalan - infocrashing - infofruit - infolivanz - infodakie - infogifted - infogalex - infonothan - inforocky - infoforest - infojad - infomike - infocrix ')
        message.channel.send(embed88);
        break;
    }
})


bot.login(process.env.token);