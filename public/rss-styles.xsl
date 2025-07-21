<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:template match="/">
        <html>
            <head>
                <title><xsl:value-of select="/rss/channel/title" /> - RSS Feed</title>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <style>
                    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
                    sans-serif; margin: 40px; line-height: 1.6; color: #333; }
                    .header { border-bottom: 1px solid #eee; padding-bottom: 20px; margin-bottom:
                    30px; }
                    .header h1 { margin: 0; color: #2c3e50; }
                    .header p { margin: 10px 0 0 0; color: #666; }
                    .item { margin-bottom: 30px; padding-bottom: 20px; border-bottom: 1px solid
                    #f0f0f0; }
                    .item h2 { margin: 0 0 10px 0; }
                    .item h2 a { color: #3498db; text-decoration: none; }
                    .item h2 a:hover { text-decoration: underline; }
                    .item-meta { color: #666; font-size: 0.9em; margin-bottom: 10px; }
                    .item-description { color: #444; }
                    .rss-info { background: #f8f9fa; padding: 20px; border-radius: 8px;
                    margin-bottom: 30px; }
                    .rss-info h3 { margin-top: 0; color: #2c3e50; }
                </style>
            </head>
            <body>
                <div class="rss-info">
                    <h3>📡 This is an RSS feed</h3>
                    <p>RSS feeds allow you to stay up to date with our latest posts. Subscribe using
                        your favorite RSS reader!</p>
                    <p>
                        <strong>Feed URL:</strong>
                        <code><xsl:value-of select="/rss/channel/link" />rss.xml</code>
                    </p>
                </div>

                <div class="header">
                    <h1>
                        <xsl:value-of select="/rss/channel/title" />
                    </h1>
                    <p>
                        <xsl:value-of select="/rss/channel/description" />
                    </p>
                    <p>
                        <strong>Website:</strong>
                        <a href="{/rss/channel/link}">
                            <xsl:value-of select="/rss/channel/link" />
                        </a>
                    </p>
                </div>

                <xsl:for-each select="/rss/channel/item">
                    <div class="item">
                        <h2>
                            <a href="{link}" target="_blank">
                                <xsl:value-of select="title" />
                            </a>
                        </h2>
                        <div class="item-meta">
                            <xsl:if test="author">Author: <xsl:value-of select="author" /> • </xsl:if>
                            Published: <xsl:value-of select="pubDate" />
                        </div>
                        <div class="item-description">
                            <xsl:value-of select="description" disable-output-escaping="yes" />
                        </div>
                    </div>
                </xsl:for-each>
            </body>
        </html>
    </xsl:template>
</xsl:stylesheet>