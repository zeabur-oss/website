# Getting Started with n8n + MCP

> Enable your n8n automation workflows to use the latest MCP tools!

Want to integrate AI tools into your workflow without writing tons of code? This article will guide you step-by-step: using n8n with Claude’s MCP (Model Context Protocol) tools to create smarter automation flows. And we’ll use Zeabur for one-click deployment—the whole process is super easy. You’ll be ready to go in no time!

## 🌱 Background: What are n8n and MCP?

**✨ What is n8n?**

![](https://camo.githubusercontent.com/718889fb1884339f6a2b2057ecdfe31afc0037c0d1574e2edc6d4b78cc25dfb0/68747470733a2f2f6e386e696f73746f726167656163636f756e742e626c6f622e636f72652e77696e646f77732e6e65742f6e386e696f2d7374726170692d626c6f62732d70726f642f6173736574732f6769746875625f73637265656e5f325f383631353532333463332e706e67)

n8n is an open-source workflow automation tool. In short, it lets you connect different apps like LEGO blocks and automate tasks without needing to code. It supports 300+ popular services.

Imagine form responses automatically going into Google Sheets, sending alerts to Slack, or even asking AI to help process content—n8n makes it all possible!

**🧠 What about MCP?**

![](https://media.licdn.com/dms/image/v2/D4D12AQGL-9El6FwUXA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1737085628985?e=2147483647&v=beta&t=XY0W5gf6awD7q_vWJdvUTjBTVXyoEwZqsZKYTEhzyks)

MCP (Model Context Protocol) is an open standard developed by Anthropic to help large language models like Claude easily connect to external tools or data sources. Think of it as a bridge that links AI to the real world.

With MCP, AI doesn’t just sit back and answer questions—it can actively look up data, use tools, and help build powerful workflows.

## 🚀 Let’s Start: Run n8n + MCP!

Now let’s walk through the full process. Just follow along and you’ll have your own n8n running on Zeabur, fully equipped to use MCP tools.

**Step 1️⃣: Deploy n8n to Zeabur with One Click**

This part is super simple. Zeabur has already prepared a template for you:

1. Open this link: [n8n Template](https://zeabur.com/en-US/templates/W2H4RW?utm_source=zeabur&utm_medium=blog&utm_campaign=use-mcp-tools-with-n8n)
2. Click the "One-click Deploy" button
3. Follow the on-screen instructions—done in about a minute!

You’ll now have your own n8n web instance ✨

**Step 2️⃣: Create Your n8n Account**

On first launch, n8n will ask you to create an account. Just enter your email and password.

**Step 3️⃣: Install the MCP Community Node**

To use MCP with n8n, you need to install a community node (like a plugin):

1. Open n8n and click the gear icon "⚙️ Settings"

![](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/n8n-settings.png)

2. Switch to the "Community Nodes" tab

![](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/n8n-community-nodes.png)

3. Click "Install New Node" and type `n8n-nodes-mcp`

![](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/n8n-install-community-node-mcp.png)

4. Click "Install"—and it’s done!

**Step 4️⃣: Add the MCP Client Node to Your Workflow**

Now you can add an MCP node to your workflow:

1. Create a new workflow (or open an existing one)
2. Click "Add Node" and search for `MCP Client`, then add it to your flow

![](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/mcp-node.png)

**Step 5️⃣: Configure the MCP Client Node**

Here’s where the magic happens. You define what the node should do (e.g., list available tools or run a specific one):

1. Choose an operation inside the MCP node (e.g., "List Tools")
2. Under **"Credentials"**, select **"MCP Client (STDIO) API"**
3. In the **"Command"** field, enter `npx`
4. In the **"Arguments"** field, enter `-y <MCP name>`

For example, to use the AirBnB MCP server, type `-y @openbnb/mcp-server-airbnb`

> 📦 You can browse available MCP tools here:
👉 [awesome-mcp-servers GitHub Page](https://github.com/punkpeye/awesome-mcp-servers)

**Step 6️⃣: Run Your Workflow and See MCP in Action!**

After setup, click the "Execute" button to run the workflow. You’ll see the MCP tools in action—looking up data, transforming it, or integrating with other tools.

![Successfully retrieved the list of tools from the AirBnB MCP inside an n8n workflow](https://cdn.zeabur.com/blogs/use-mcp-tools-with-n8n/mcp-client-list-tools.png)

## 🛠️ Can’t Find the Right MCP Tool? Build Your Own!

If no existing MCP tool fits your needs, you can build your own—with AI’s help too!

1. Use an AI dev tool (like Cursor or GPT) to generate MCP server code
2. Deploy your MCP server on Zeabur
3. In n8n, configure the MCP client node to connect to your custom tool

Now you’ve got a fully customized AI integration pipeline 🧑‍💻

## 🎉 Wrapping Up: You’re Now an n8n + MCP Pro!

After completing these steps, you should now be able to:

✅ Deploy n8n on Zeabur
✅ Install and configure the MCP node
✅ Enable Claude to use external tools
✅ Even build your own MCP tool

This combo makes your AI workflows incredibly powerful. If you found this helpful, feel free to share it—and let us know what cool stuff you build!

## 📚 Further Reading

- [MCP Official Introduction](https://modelcontextprotocol.io/introduction)
- [n8n Documentation](https://docs.n8n.io/)
- [n8n Community Nodes](https://docs.n8n.io/integrations/community-nodes/)
