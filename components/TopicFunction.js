/*
 * Returns a block of Python methods the user can call to publish to each topic.
 * Input: list of Operation models from the parsed AsyncAPI document with action receive.
 */
export function TopicFunction({ operations }) {
  const topicsDetails = getTopics(operations);
  let functions = '';

  topicsDetails.forEach((t) => {
    functions += `def send${t.name}(self, id):
        topic = "${t.topic}"
        self.client.publish(topic, id)\n`;
  });

  return functions;
}

/*
 * Returns one object per operation with:
 * - name: operationId from the AsyncAPI document (capitalized)
 * - topic: channel address
 */
function getTopics(operations) {
  const topicsDetails = [];

  operations.forEach((op) => {
    const channels = op.channels().all();
    if (!channels.length) return;

    const channel = channels[0];
    const operationId = op.operationId() || op.id();

    topicsDetails.push({
      name: operationId.charAt(0).toUpperCase() + operationId.slice(1),
      topic: channel.address()
    });
  });

  return topicsDetails;
}
