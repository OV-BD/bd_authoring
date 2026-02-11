export const generateStandaloneHtml = (title: string, content: any, extraScript: string = '') => {
    const blocksHtml = content.blocks?.map((block: any) => {
        if (block.type === 'text') {
            if (block.content.variant === '2col') {
                return `
                    <div class="block text-block grid-2">
                        <div><p>${block.content.bodyLeft.replace(/\n/g, '<br>')}</p></div>
                        <div><p>${block.content.bodyRight.replace(/\n/g, '<br>')}</p></div>
                    </div>
                `;
            }
            if (block.content.variant === '3col') {
                return `
                    <div class="block text-block grid-3">
                        <div><p>${block.content.body1.replace(/\n/g, '<br>')}</p></div>
                        <div><p>${block.content.body2.replace(/\n/g, '<br>')}</p></div>
                        <div><p>${block.content.body3.replace(/\n/g, '<br>')}</p></div>
                    </div>
                `;
            }
            const tag = (block.content.variant === 'h1') ? 'h1' : (block.content.variant === 'h2' ? 'h2' : (block.content.variant === 'h3' ? 'h3' : 'h2'));
            if (['h1', 'h2', 'h3'].includes(block.content.variant)) {
                return `<div class="block text-block"><${tag}>${block.content.title}</${tag}></div>`;
            }
            return `
                <div class="block text-block">
                    <h2>${block.content.title}<span>.</span></h2>
                    <p>${block.content.body.replace(/\n/g, '<br>')}</p>
                </div>
            `;
        }
        if (block.type === 'image' || block.type === 'video') {
            return `
                <div class="block image-block">
                    ${block.content.url
                    ? (block.type === 'image' ? `<img src="${block.content.url}" alt="Asset">` : `<video src="${block.content.url}" controls style="width:100%; border-radius:2rem"></video>`)
                    : `<div class="placeholder">Missing Visual Asset</div>`}
                </div>
            `;
        }
        if (block.type === 'flipcards') {
            const cards = block.content.cards.map((card: any) => `
                <div class="flip-card">
                    <div class="flip-card-inner">
                        <div class="flip-card-front"><h3>${card.front}</h3></div>
                        <div class="flip-card-back"><p>${card.back}</p></div>
                    </div>
                </div>
            `).join('');
            return `<div class="grid-2" style="margin-bottom: 5rem">${cards}</div>`;
        }
        if (block.type === 'table' && !block.content.configNeeded) {
            const rowsHtml = block.content.rows.map((row: any) => `
                <tr>
                    ${row.map((cell: any) => `
                        <td style="background-color: ${cell.color}; font-size: ${cell.size}; font-family: ${cell.font}; padding: 2rem; border: 1px solid #f0f0f0; font-weight: 700;">
                            ${cell.text}
                        </td>
                    `).join('')}
                </tr>
            `).join('');
            return `
                <div class="block" style="padding: 0; overflow: hidden;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
            `;
        }
        if (block.type === 'accordion') {
            const items = block.content.items.map((item: any) => `
                <details class="accordion-item">
                    <summary>${item.title}</summary>
                    <div class="accordion-content"><p>${item.body}</p></div>
                </details>
            `).join('');
            return `<div class="block" style="padding: 2rem">${items}</div>`;
        }
        if (block.type === 'divider') return `<div class="divider"></div>`;
        if (block.type.startsWith('question-')) {
            const options = block.content.options.map((opt: string) => `
                <div class="option" onclick="this.style.borderColor='var(--brand-orange)'; this.style.color='var(--brand-orange)'">${opt}</div>
            `).join('');
            return `
                <div class="block quiz-block">
                    <span class="eyebrow">Knowledge Check</span>
                    <h3>${block.content.question}</h3>
                    <div class="options">${options}</div>
                </div>
            `;
        }
        return '';
    }).join('') || '';

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | BairesDev Learning</title>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>
        :root {
            --brand-orange: #F25A29;
            --brand-black: #1A1A1A;
            --brand-slate: #4D4D4D;
            --brand-bg-soft: #F9F3F0;
            --brand-white: #FFFFFF;
        }

        body {
            font-family: 'Montserrat', sans-serif;
            background-color: var(--brand-bg-soft);
            color: var(--brand-slate);
            margin: 0;
            line-height: 1.6;
        }

        header {
            background: white;
            padding: 2rem 4rem;
            border-bottom: 1px solid #eee;
            margin-bottom: 4rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .header-title h1 {
            font-weight: 900;
            font-size: 1.5rem;
            margin: 0;
            color: var(--brand-black);
        }

        .header-title span { color: var(--brand-orange); }

        .container {
            max-width: 900px;
            mx-auto;
            margin-left: auto;
            margin-right: auto;
            padding: 0 2rem 10rem;
        }

        .intro {
            margin-bottom: 6rem;
        }

        .intro h1 {
            font-size: 4rem;
            font-weight: 900;
            color: var(--brand-black);
            margin: 0;
            letter-spacing: -2px;
            line-height: 1;
        }

        .block {
            background: white;
            border-radius: 3rem;
            padding: 4rem;
            margin-bottom: 5rem;
            box-shadow: 0 20px 40px rgba(0,0,0,0.03);
            border: 1px solid #f0f0f0;
            animation: fadeIn 0.8s ease-out;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .text-block h2 {
            font-size: 2rem;
            font-weight: 900;
            margin-bottom: 2rem;
        }

        .text-block h2 span { color: var(--brand-orange); }

        .image-block {
            padding: 0.5rem;
            overflow: hidden;
        }

        .image-block img {
            width: 100%;
            border-radius: 2.5rem;
            display: block;
        }

        .quiz-block {
            background: var(--brand-black);
            color: white;
        }

        .quiz-block h3 { color: white; font-weight: 900; font-size: 1.5rem; margin-top: 1rem; }

        .eyebrow {
            font-size: 0.7rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: var(--brand-orange);
        }

        .options { margin-top: 2rem; display: flex; flex-direction: column; gap: 1rem; }

        .option {
            padding: 1.5rem;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 1rem;
            font-weight: 700;
        }

        .placeholder {
            height: 400px;
            background: #111;
            display: flex;
            align-items: center;
            justify-content: center;
            color: rgba(255,255,255,0.2);
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        footer {
            text-align: center;
            padding: 4rem;
            opacity: 0.3;
            font-weight: 900;
            font-size: 0.6rem;
            text-transform: uppercase;
            letter-spacing: 3px;
        }
        
        button.completion-trigger {
            margin-top: 4rem;
            padding: 1.5rem 3rem;
            background: var(--brand-orange);
            color: white;
            border: none;
            border-radius: 1.5rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 2px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        button.completion-trigger:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(242,90,41,0.2); }

        .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
        }

        .grid-3 {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 2rem;
        }

        .flip-card {
            perspective: 1000px;
            aspect-ratio: 16/9;
        }

        .flip-card-inner {
            position: relative;
            width: 100%;
            height: 100%;
            transition: transform 0.6s;
            transform-style: preserve-3d;
            cursor: pointer;
        }

        .flip-card:hover .flip-card-inner {
            transform: rotateY(180deg);
        }

        .flip-card-front, .flip-card-back {
            position: absolute;
            inset: 0;
            backface-visibility: hidden;
            border-radius: 2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }

        .flip-card-front {
            background: white;
            color: var(--brand-black);
            border: 1px solid #f0f0f0;
        }

        .flip-card-back {
            background: var(--brand-black);
            color: white;
            transform: rotateY(180deg);
        }

        .accordion-item {
            border-bottom: 1px solid #eee;
        }

        .accordion-item summary {
            padding: 2rem;
            font-weight: 800;
            cursor: pointer;
            list-none;
            display: flex;
            justify-content: space-between;
        }

        .accordion-content {
            padding: 0 2rem 2rem;
            font-weight: 500;
            color: var(--brand-slate);
        }

        .divider {
            height: 1px;
            background: #eee;
            margin: 4rem 0;
            position: relative;
        }

        .divider::after {
            content: '';
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 8px;
            height: 8px;
            background: var(--brand-orange);
            border-radius: 50%;
        }
    </style>
</head>
<body>
    <header>
        <div class="header-title">
            <h1>${title}<span>.</span></h1>
        </div>
        <div class="eyebrow" style="color: #ccc">BairesDev LMS Client</div>
    </header>

    <div class="container">
        <div class="intro">
            <div class="eyebrow">Linear Framework</div>
            <h1>${title}</h1>
        </div>

        <div class="content">
            ${blocksHtml}
        </div>
        
        <div style="text-align: center">
            <button class="completion-trigger" onclick="window.setComplete()">Submit Module Results</button>
        </div>

        <footer>
            End of Synthesis Vector Package
        </footer>
    </div>
    <script>${extraScript}</script>
    <script>
        window.onload = function() {
            if (window.initLMS) window.initLMS();
        }
    </script>
</body>
</html>
    `;
};
