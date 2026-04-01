// Queue class implementation
class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(item) {
    this.items.push(item);
  }

  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.shift();
  }

  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

// PrinterQueue class that uses the Queue to manage print jobs
class PrinterQueue {
  constructor() {
    this.queue = new Queue();
  }

  // Add a print job with name and number of pages
  addJob(name, pages) {
    this.queue.enqueue({ name, pages });
  }

  // Process the next job in the queue
  processJob() {
    const job = this.queue.dequeue();
    if (job) {
      console.log(`Processing job: ${job.name} with ${job.pages} pages`);
    } else {
      console.log("No jobs to process");
    }
    return job;
  }

  // Print the current queue
  printQueue() {
    console.log("Current queue:");
    this.queue.items.forEach(job => {
      console.log(`${job.name}: ${job.pages} pages`);
    });
    if (this.queue.isEmpty()) {
      console.log("Queue is empty");
    }
  }
}

// Test the implementation
const printer = new PrinterQueue();

// Add multiple print jobs
printer.addJob("Document1", 5);
printer.addJob("Document2", 10);
printer.addJob("Report", 3);

// Print the queue
printer.printQueue();

// Process jobs
printer.processJob();
printer.processJob();

// Print the queue again
printer.printQueue();

// Process remaining job
printer.processJob();

// Try to process when empty
printer.processJob();